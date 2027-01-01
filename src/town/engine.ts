import { BUILDINGS, type Building, type Point, type Rect } from "./content";

export const W = 960;
export const H = 540;
export type Dir = "up" | "down" | "left" | "right";
export type Atmosphere = "day" | "sunset" | "rain" | "night";
export type Action = "jump" | "wave" | "coffee" | "dance";
export type Progress = {
  visited: string[];
  chips: number;
  bugs: number;
  jump: number;
  coffee: number;
};

const CHIPS: [number, number][] = [
  [60, 247],
  [160, 226],
  [300, 270],
  [400, 230],
  [560, 268],
  [660, 228],
  [800, 262],
  [900, 236],
  [300, 186],
  [600, 182],
  [560, 450],
  [476, 300],
];
const BUGS: [number, number][] = [
  [230, 250],
  [620, 240],
  [360, 280],
  [580, 200],
  [860, 280],
];
export const CHIP_COUNT = CHIPS.length;
export const BUG_COUNT = BUGS.length;

// The pond in the top-right corner of the painted map.
const POND: Rect = { x: 873, y: 8, w: 87, h: 128 };
const SOLIDS: Rect[] = [POND, ...BUILDINGS.map((b) => b.rect)];
const LANES = [238, 600, 725];
const ROAD_Y = 250;
const LAMPS: [number, number][] = [
  [411, 205],
  [541, 205],
  [411, 258],
  [541, 258],
  [45, 275],
  [252, 275],
  [712, 275],
  [911, 275],
];

const KEYS: Record<string, Dir> = {
  ArrowUp: "up",
  KeyW: "up",
  ArrowDown: "down",
  KeyS: "down",
  ArrowLeft: "left",
  KeyA: "left",
  ArrowRight: "right",
  KeyD: "right",
};

export type TownCallbacks = {
  onNear: (b: Building | null) => void;
  onEnter: (b: Building) => void;
  onProgress: (p: Progress) => void;
};

export type TownControls = {
  /** Returns true when the key was a game key, so the page should not scroll. */
  key: (code: string, down: boolean) => boolean;
  hold: (dir: Dir, down: boolean) => void;
  act: (a: Action) => void;
  enter: (id: string) => void;
  enterNear: () => void;
  click: (x: number, y: number) => void;
  setAtmosphere: (a: Atmosphere) => void;
  destroy: () => void;
};

const free = (x: number, y: number) =>
  x > 10 &&
  x < W - 10 &&
  y > 20 &&
  y < H - 6 &&
  !SOLIDS.some((r) => x > r.x - 7 && x < r.x + r.w + 7 && y > r.y + 10 && y < r.y + r.h + 4);

const distToRect = (p: Point, r: Rect) =>
  Math.hypot(Math.max(r.x - p.x, 0, p.x - r.x - r.w), Math.max(r.y - p.y, 0, p.y - r.y - r.h));

export function startTown(
  canvas: HTMLCanvasElement,
  artUrl: string,
  cb: TownCallbacks,
): TownControls {
  const g = canvas.getContext("2d");
  const art = new Image();
  art.src = artUrl;

  const P = { x: 476, y: 249, dir: "down" as Dir, moving: false, jump: 0, boost: 0, step: 0 };
  const held = new Set<Dir>();
  const visited = new Set<string>();
  const chips = CHIPS.map(([x, y]) => ({ x, y }));
  const bugs = BUGS.map(([x, y], i) => ({ x, y, seed: i * 1.7 }));
  const Q = { chips: 0, bugs: 0, jump: 0, coffee: 0 };
  let path: Point[] = [];
  let autoEnter: string | null = null;
  let stuck = 0;
  let near: Building | null = null;
  let atmosphere: Atmosphere = "day";
  let emote = { text: "", t: 0 };
  let dance = 0;
  let time = 0;
  let last = performance.now();
  let raf = 0;

  const emit = () => cb.onProgress({ visited: [...visited], ...Q });

  function enter(id: string) {
    const b = BUILDINGS.find((x) => x.id === id);
    if (!b) return;
    visited.add(id);
    path = [];
    autoEnter = null;
    held.clear();
    emit();
    cb.onEnter(b);
  }

  function act(a: Action) {
    if (a === "jump") {
      if (P.jump <= 0) {
        P.jump = 0.45;
        Q.jump++;
        emit();
      }
    } else if (a === "coffee") {
      P.boost = 6;
      Q.coffee++;
      emote = { text: "☕", t: 1.2 };
      emit();
    } else if (a === "wave") {
      emote = { text: "👋", t: 1.2 };
    } else {
      dance = 1.6;
      emote = { text: "🎵", t: 1.6 };
    }
  }

  function walkTo(b: Building) {
    const pts: Point[] = [];
    if (P.y > 295) {
      const lane = LANES.reduce(
        (best, l) => (Math.abs(l - P.x) < Math.abs(best - P.x) ? l : best),
        238,
      );
      pts.push({ x: lane, y: P.y }, { x: lane, y: ROAD_Y });
    }
    if (b.lane !== undefined) pts.push({ x: b.lane, y: ROAD_Y }, { x: b.lane, y: b.door.y });
    pts.push(b.door);
    path = pts;
    autoEnter = b.id;
    stuck = 0;
  }

  function click(x: number, y: number) {
    const b = BUILDINGS.find(
      (o) =>
        x > o.rect.x - 6 &&
        x < o.rect.x + o.rect.w + 6 &&
        y > o.rect.y - 16 &&
        y < o.rect.y + o.rect.h + 6,
    );
    if (b) walkTo(b);
    else {
      path = [{ x: Math.min(W - 12, Math.max(12, x)), y: Math.min(H - 8, Math.max(22, y)) }];
      autoEnter = null;
      stuck = 0;
    }
  }

  function update(dt: number) {
    time += dt;
    let vx = (held.has("right") ? 1 : 0) - (held.has("left") ? 1 : 0);
    let vy = (held.has("down") ? 1 : 0) - (held.has("up") ? 1 : 0);
    if (vx || vy) {
      path = [];
      autoEnter = null;
    } else {
      const t = path[0];
      if (t) {
        const dx = t.x - P.x;
        const dy = t.y - P.y;
        if (Math.hypot(dx, dy) < 3) {
          path.shift();
          if (!path.length && autoEnter) enter(autoEnter);
        } else {
          vx = dx;
          vy = dy;
        }
      }
    }
    const len = Math.hypot(vx, vy);
    P.moving = len > 0;
    if (len > 0) {
      const sp = ((P.boost > 0 ? 190 : 115) * dt) / len;
      const ox = P.x;
      const oy = P.y;
      if (free(P.x + vx * sp, P.y)) P.x += vx * sp;
      if (free(P.x, P.y + vy * sp)) P.y += vy * sp;
      P.dir = Math.abs(vx) > Math.abs(vy) ? (vx > 0 ? "right" : "left") : vy > 0 ? "down" : "up";
      P.step += dt * 10;
      if (path.length && Math.hypot(P.x - ox, P.y - oy) < 0.05) {
        stuck += dt;
        if (stuck > 0.4) {
          path = [];
          autoEnter = null;
        }
      } else stuck = 0;
    }
    P.jump = Math.max(0, P.jump - dt);
    P.boost = Math.max(0, P.boost - dt);
    dance = Math.max(0, dance - dt);
    emote.t = Math.max(0, emote.t - dt);

    for (let i = chips.length - 1; i >= 0; i--) {
      const c = chips[i];
      if (c && Math.hypot(P.x - c.x, P.y - c.y) < 14) {
        chips.splice(i, 1);
        Q.chips++;
        emit();
      }
    }
    for (let i = bugs.length - 1; i >= 0; i--) {
      const b = bugs[i];
      if (!b) continue;
      const bx = b.x + Math.sin(time * 1.3 + b.seed) * 14;
      if (P.jump > 0 && Math.hypot(P.x - bx, P.y - b.y) < 18) {
        bugs.splice(i, 1);
        Q.bugs++;
        emote = { text: "✨", t: 0.8 };
        emit();
      }
    }

    let best: Building | null = null;
    let bestD = 26;
    for (const b of BUILDINGS) {
      const d = distToRect(P, b.rect);
      if (d < bestD) {
        bestD = d;
        best = b;
      }
    }
    if (best !== near) {
      near = best;
      cb.onNear(near);
    }
  }

  function draw(c: CanvasRenderingContext2D) {
    c.setTransform(canvas.width / W, 0, 0, canvas.height / H, 0, 0);
    const R = (x: number, y: number, w: number, h: number, col: string) => {
      c.fillStyle = col;
      c.fillRect(x, y, w, h);
    };
    if (art.complete && art.naturalWidth) c.drawImage(art, 0, 0, W, H);
    else R(0, 0, W, H, "#4f9a45");

    const bob = Math.sin(time * 3.3) * 2;
    for (const ch of chips) {
      const y = ch.y - 6 + bob;
      c.beginPath();
      c.moveTo(ch.x, y - 7);
      c.lineTo(ch.x + 5, y);
      c.lineTo(ch.x, y + 7);
      c.lineTo(ch.x - 5, y);
      c.closePath();
      c.fillStyle = "#5fd3f3";
      c.fill();
      c.strokeStyle = "#fff";
      c.lineWidth = 1.5;
      c.stroke();
    }
    for (const b of bugs) {
      const bx = b.x + Math.sin(time * 1.3 + b.seed) * 14;
      R(bx - 5, b.y - 5, 10, 7, "#3a1420");
      R(bx - 4, b.y - 4, 8, 5, "#e0364f");
      R(bx - 2, b.y - 3, 1, 1, "#fff");
      R(bx + 1, b.y - 3, 1, 1, "#fff");
    }

    // Name plate above each building; the buildings themselves are part of the painted map.
    c.font = "8px 'Press Start 2P',monospace";
    c.textAlign = "center";
    for (const b of BUILDINGS) {
      const seen = visited.has(b.id);
      const hot = near === b;
      const t = (seen ? "✓ " : "") + b.name.toUpperCase();
      const w = c.measureText(t).width + 14;
      const cx = b.rect.x + b.rect.w / 2;
      const y = Math.max(4, b.rect.y - 14);
      R(cx - w / 2 - 2, y - 2, w + 4, 20, hot ? "#ffd23f" : seen ? "#8fe0b0" : "#f6e8c0");
      R(cx - w / 2, y, w, 16, "#18343c");
      c.fillStyle = hot ? "#ffd23f" : seen ? "#8fe0b0" : "#f6e8c0";
      c.fillText(t, cx, y + 12);
    }

    // Character
    const jy = P.jump > 0 ? Math.sin(Math.PI * (1 - P.jump / 0.45)) * 16 : 0;
    const sway = dance > 0 ? Math.sin(time * 18) * 2 : 0;
    const x = Math.round(P.x + sway);
    const y = Math.round(P.y - jy);
    c.fillStyle = "rgba(0,0,0,.3)";
    c.beginPath();
    c.ellipse(P.x, P.y + 1, 8 - jy / 5, 3, 0, 0, Math.PI * 2);
    c.fill();
    const leg = P.moving ? Math.round(Math.sin(P.step) * 2) : 0;
    R(x - 7, y - 25, 14, 24, "#14262c");
    R(x - 5, y - 6 + Math.min(0, leg), 4, 6 - Math.min(0, leg), "#27405a");
    R(x + 1, y - 6 + Math.min(0, -leg), 4, 6 - Math.min(0, -leg), "#27405a");
    R(x - 6, y - 15, 12, 9, P.boost > 0 ? "#ff8a3d" : "#ffd23f");
    R(x - 5, y - 24, 10, 9, "#e0a070");
    R(x - 5, y - 24, 10, P.dir === "up" ? 8 : 3, "#2a1b14");
    if (P.dir === "down") {
      R(x - 3, y - 20, 2, 2, "#14262c");
      R(x + 1, y - 20, 2, 2, "#14262c");
    } else if (P.dir !== "up") {
      R(x + (P.dir === "right" ? 2 : -4), y - 20, 2, 2, "#14262c");
    }
    if (emote.t > 0) {
      c.font = "14px sans-serif";
      c.fillText(emote.text, x, y - 30);
    }

    if (atmosphere === "sunset") R(0, 0, W, H, "rgba(255,120,40,.22)");
    if (atmosphere === "rain") {
      R(0, 0, W, H, "rgba(40,70,100,.3)");
      c.strokeStyle = "rgba(210,230,255,.55)";
      c.lineWidth = 1;
      c.beginPath();
      for (let i = 0; i < 90; i++) {
        const rx = (i * 97 + time * 140) % (W + 40);
        const ry = (i * 53 + time * 620) % H;
        c.moveTo(rx, ry);
        c.lineTo(rx - 4, ry + 12);
      }
      c.stroke();
    }
    if (atmosphere === "night") {
      R(0, 0, W, H, "rgba(12,18,60,.55)");
      for (const [lx, ly] of LAMPS) {
        const glow = c.createRadialGradient(lx, ly, 2, lx, ly, 46);
        glow.addColorStop(0, "rgba(255,220,130,.5)");
        glow.addColorStop(1, "rgba(255,220,130,0)");
        c.fillStyle = glow;
        c.fillRect(lx - 46, ly - 46, 92, 92);
      }
    }
  }

  function frame(now: number) {
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    update(dt);
    if (g) draw(g);
    raf = requestAnimationFrame(frame);
  }
  raf = requestAnimationFrame(frame);
  emit();

  return {
    key(code, down) {
      const d = KEYS[code];
      if (d) {
        if (down) held.add(d);
        else held.delete(d);
        return true;
      }
      if (!["Space", "KeyE", "Enter", "KeyC"].includes(code)) return false;
      if (down) {
        if (code === "Space") act("jump");
        else if (code === "KeyC") act("coffee");
        else if (near) enter(near.id);
      }
      return true;
    },
    hold(dir, down) {
      if (down) held.add(dir);
      else held.delete(dir);
    },
    act,
    enter,
    enterNear() {
      if (near) enter(near.id);
    },
    click,
    setAtmosphere(a) {
      atmosphere = a;
    },
    destroy() {
      cancelAnimationFrame(raf);
    },
  };
}
