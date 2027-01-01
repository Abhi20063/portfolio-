import { useEffect, useRef, useState } from "react";

import art from "@/assets/town-art.webp.asset.json";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

import { BUILDINGS, type Building } from "./content";
import {
  BUG_COUNT,
  CHIP_COUNT,
  H,
  W,
  startTown,
  type Action,
  type Atmosphere,
  type Dir,
  type Progress,
  type TownControls,
} from "./engine";
import { questProgress } from "./quest";

const ACTIONS: [Action, string][] = [
  ["jump", "🦘 Jump"],
  ["wave", "👋 Wave"],
  ["coffee", "☕ Coffee"],
  ["dance", "💃 Dance"],
];
const SKIES: [Atmosphere, string][] = [
  ["day", "☀️ Day"],
  ["sunset", "🌅 Sunset"],
  ["rain", "🌧️ Monsoon"],
  ["night", "🌙 Night"],
];
const PAD: [Dir, string, string, string][] = [
  ["up", "▲", "Up", "col-start-2"],
  ["left", "◀", "Left", "col-start-1 row-start-2"],
  ["down", "▼", "Down", "col-start-2 row-start-2"],
  ["right", "▶", "Right", "col-start-3 row-start-2"],
];

const chip =
  "rounded-md border-2 border-deep-foreground/30 bg-deep-foreground/10 px-3 py-2 text-deep-foreground transition-colors hover:bg-deep-foreground/20 aria-pressed:border-sun aria-pressed:bg-sun aria-pressed:text-foreground";

export function BuildingBody({ b }: { b: Building }) {
  return (
    <ul className="grid gap-3">
      {b.items.map((it) => (
        <li key={it.heading} className="rounded-lg border-2 border-foreground bg-background p-4">
          <h4 className="font-bold">{it.heading}</h4>
          {it.href ? (
            <a
              href={it.href}
              className="mt-1 block break-all text-sm font-semibold underline underline-offset-4 hover:text-accent"
            >
              {it.text}
            </a>
          ) : (
            <p className="mt-1 text-sm text-muted-foreground">{it.text}</p>
          )}
          {it.tags && (
            <div className="mt-3 flex flex-wrap gap-2">
              {it.tags.map((t) => (
                <span
                  key={t}
                  className="rounded bg-foreground px-2 py-1 font-pixel text-[9px] text-background"
                >
                  {t}
                </span>
              ))}
            </div>
          )}
        </li>
      ))}
    </ul>
  );
}

export function TownSection({ onLevel }: { onLevel: (level: number) => void }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const town = useRef<TownControls | null>(null);
  const [near, setNear] = useState<Building | null>(null);
  const [open, setOpen] = useState<Building | null>(null);
  const [sky, setSky] = useState<Atmosphere>("day");
  const [prog, setProg] = useState<Progress>({
    visited: [],
    chips: 0,
    bugs: 0,
    jump: 0,
    coffee: 0,
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const controls = startTown(canvas, art.url, {
      onNear: setNear,
      onEnter: setOpen,
      onProgress: setProg,
    });
    town.current = controls;
    return () => controls.destroy();
  }, []);

  const q = questProgress({ ...prog, visited: prog.visited.length });
  useEffect(() => onLevel(q.level), [q.level, onLevel]);

  const rows: [string, boolean, string][] = [
    [
      "Visit every building",
      prog.visited.length === BUILDINGS.length,
      `${prog.visited.length}/${BUILDINGS.length}`,
    ],
    ["Collect the skill chips", prog.chips === CHIP_COUNT, `${prog.chips}/${CHIP_COUNT}`],
    ["Jump on bugs to fix them", prog.bugs === BUG_COUNT, `${prog.bugs}/${BUG_COUNT}`],
    ["Jump (Space)", prog.jump > 0, ""],
    ["Drink a coffee (C)", prog.coffee > 0, ""],
  ];

  return (
    <section
      id="town"
      className="scroll-mt-16 bg-deep px-4 pb-20 pt-6 text-deep-foreground sm:px-8"
    >
      <div className="mx-auto max-w-7xl">
        <h2 className="font-pixel text-lg text-sun sm:text-2xl">PORTFOLIO TOWN</h2>
        <p className="mt-3 max-w-xl text-deep-foreground/80">
          Walk into a building to see the work behind it, or tap a place on the town map.
        </p>

        <div className="mt-8 grid gap-6 lg:grid-cols-[18rem_minmax(0,1fr)]">
          <aside className="order-2 grid content-start gap-4 lg:order-1">
            <div className="rounded-xl border-2 border-foreground bg-card p-4 text-card-foreground hard-shadow">
              <div className="flex items-center gap-3">
                <span className="grid size-14 shrink-0 place-items-center rounded-lg border-2 border-foreground bg-sun font-display text-xl">
                  AA
                </span>
                <div className="min-w-0">
                  <span className="font-pixel text-[9px] text-accent">DEVELOPER</span>
                  <b className="block font-pixel text-sm">ABHISHEK</b>
                </div>
              </div>
              <ul className="mt-4 grid gap-1 text-sm">
                <li>🎓 MCA, Rajagiri College of Social Sciences</li>
                <li>⚡ Java, Python, PHP and MySQL</li>
                <li>📍 Kerala, India (IST)</li>
              </ul>
            </div>

            <div className="rounded-xl border-2 border-foreground bg-card p-4 text-card-foreground hard-shadow">
              <b className="font-pixel text-[10px]" data-testid="quest-title">
                Quest log · LVL {q.level} · {q.xp} XP
              </b>
              <div className="mt-3 h-3 overflow-hidden rounded-full border-2 border-foreground bg-background">
                <i
                  className="block h-full bg-accent transition-all"
                  style={{ width: `${q.intoLevel}%` }}
                />
              </div>
              <small className="mt-1 block text-xs text-muted-foreground">
                {q.toNext} XP to LVL {q.level + 1}
              </small>
              <ul className="mt-3 grid gap-1.5 text-sm">
                {rows.map(([t, done, count]) => (
                  <li key={t} className="flex justify-between gap-2">
                    <span>
                      {done ? "✅" : "⬜"} {t}
                    </span>
                    <span className="font-pixel text-[9px]">{count}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl border-2 border-foreground bg-card p-4 text-card-foreground hard-shadow">
              <b className="font-pixel text-[10px]">🏛 Town map</b>
              <div className="mt-3 grid gap-2">
                {BUILDINGS.map((b) => (
                  <button
                    key={b.id}
                    type="button"
                    onClick={() => town.current?.enter(b.id)}
                    className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-2 rounded-md border-2 border-foreground bg-background px-3 py-2 text-left text-sm transition-colors hover:bg-sun"
                  >
                    <span>{b.icon}</span>
                    <b className="truncate">{b.name}</b>
                    <small className="text-xs text-muted-foreground">
                      {prog.visited.includes(b.id) ? "✅ " : ""}
                      {b.blurb}
                    </small>
                  </button>
                ))}
              </div>
            </div>
          </aside>

          <div className="order-1 min-w-0 lg:order-2">
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-t-xl border-2 border-b-0 border-foreground bg-foreground px-3 py-2 font-pixel text-[9px] text-background">
              <span>● PORTFOLIO TOWN // ABHISHEK A</span>
              <span data-testid="location">📍 {near ? near.name : "Town Square Plaza"}</span>
              <span>
                ✦ {prog.visited.length}/{BUILDINGS.length} Landmarks
              </span>
            </div>
            <div
              id="stage"
              tabIndex={0}
              role="application"
              aria-label="Pixel town. Use WASD or the arrow keys to walk, E to enter a building."
              onKeyDown={(e) => {
                if (e.metaKey || e.ctrlKey || e.altKey) return;
                if (town.current?.key(e.code, true)) e.preventDefault();
              }}
              onKeyUp={(e) => town.current?.key(e.code, false)}
              className="overflow-hidden rounded-b-xl border-2 border-foreground bg-foreground outline-hidden focus-visible:ring-4 focus-visible:ring-sun"
            >
              <canvas
                ref={canvasRef}
                width={W * 2}
                height={H * 2}
                onClick={(e) => {
                  const r = e.currentTarget.getBoundingClientRect();
                  town.current?.click(
                    ((e.clientX - r.left) / r.width) * W,
                    ((e.clientY - r.top) / r.height) * H,
                  );
                  e.currentTarget.parentElement?.focus({ preventScroll: true });
                }}
                className="block aspect-video w-full cursor-pointer"
              />
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
              <span className="font-pixel text-[9px] leading-relaxed text-deep-foreground/70">
                Click to walk · WASD / arrows · E to enter
              </span>
              <button
                type="button"
                disabled={!near}
                onClick={() => town.current?.enterNear()}
                className="rounded-md border-2 border-foreground bg-sun px-4 py-3 font-pixel text-[10px] text-foreground hard-shadow disabled:bg-deep-foreground/20 disabled:text-deep-foreground/60 disabled:shadow-none"
              >
                {near ? `Enter ${near.name}` : "Walk to a building"}
              </button>
            </div>

            <div className="mt-5 flex flex-wrap items-start justify-between gap-5">
              <div className="grid gap-3">
                <div className="flex flex-wrap items-center gap-2 font-pixel text-[9px]">
                  <span className="text-deep-foreground/70">ACTIONS:</span>
                  {ACTIONS.map(([a, label]) => (
                    <button
                      key={a}
                      type="button"
                      className={chip}
                      onClick={() => town.current?.act(a)}
                    >
                      {label}
                    </button>
                  ))}
                </div>
                <div className="flex flex-wrap items-center gap-2 font-pixel text-[9px]">
                  <span className="text-deep-foreground/70">TIME OF DAY:</span>
                  {SKIES.map(([a, label]) => (
                    <button
                      key={a}
                      type="button"
                      aria-pressed={sky === a}
                      className={chip}
                      onClick={() => {
                        setSky(a);
                        town.current?.setAtmosphere(a);
                      }}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>
              <div className="grid touch-none grid-cols-3 gap-1 select-none">
                {PAD.map(([d, glyph, label, pos]) => (
                  <button
                    key={d}
                    type="button"
                    aria-label={label}
                    className={`${pos} size-12 rounded-md border-2 border-deep-foreground/30 bg-deep-foreground/10 text-deep-foreground active:bg-sun active:text-foreground`}
                    onPointerDown={() => town.current?.hold(d, true)}
                    onPointerUp={() => town.current?.hold(d, false)}
                    onPointerLeave={() => town.current?.hold(d, false)}
                    onPointerCancel={() => town.current?.hold(d, false)}
                  >
                    {glyph}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <Dialog open={!!open} onOpenChange={(o) => !o && setOpen(null)}>
        <DialogContent className="max-h-[85vh] overflow-y-auto border-2 border-foreground bg-card sm:max-w-xl">
          {open && (
            <>
              <DialogHeader className="text-left">
                <span className="font-pixel text-[10px] text-accent">
                  {open.icon} {open.eyebrow}
                </span>
                <DialogTitle className="font-display text-3xl font-normal leading-tight">
                  {open.title}
                </DialogTitle>
                <DialogDescription className="text-base">{open.lead}</DialogDescription>
              </DialogHeader>
              <BuildingBody b={open} />
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
