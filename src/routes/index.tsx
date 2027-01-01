import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";

import { BUILDINGS } from "@/town/content";
import { BuildingBody, TownSection } from "@/town/TownSection";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Abhishek A — Portfolio Town" },
      {
        name: "description",
        content:
          "Abhishek A is an MCA student and developer from Kerala. Explore his projects, skills, education and contact details by walking through a playable pixel village.",
      },
      { property: "og:title", content: "Abhishek A — Portfolio Town" },
      {
        property: "og:description",
        content:
          "A playable pixel village portfolio: walk into buildings to see projects, skills and contact details.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const ROWS: [string, string, string][] = [
  ["2026 – now", "MCA student & developer", "Rajagiri College of Social Sciences"],
  [
    "Built",
    "Online Supermarket · Doctor's Prescription Translator",
    "A PHP storefront and a Python OCR tool",
  ],
  ["Status", "Open to internships & entry-level roles", "Kerala, India"],
];

function Clock() {
  const [now, setNow] = useState("");
  useEffect(() => {
    const tick = () =>
      setNow(
        new Date().toLocaleTimeString("en-IN", { timeZone: "Asia/Kolkata", hour12: true }) + " IST",
      );
    tick();
    const id = window.setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);
  return <span className="hidden font-pixel text-[9px] md:inline">{now}</span>;
}

function play() {
  const stage = document.getElementById("stage");
  document.getElementById("town")?.scrollIntoView({ behavior: "smooth" });
  stage?.focus({ preventScroll: true });
}

const btn =
  "rounded-md border-2 border-foreground px-5 py-3 font-pixel text-[10px] hard-shadow transition-transform hover:-translate-y-0.5";
const keycap =
  "absolute hidden rounded-lg border-2 border-foreground bg-card px-4 py-3 font-pixel text-sm hard-shadow lg:block";

function Index() {
  const [level, setLevel] = useState(1);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-40 grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 border-b-2 border-foreground bg-background/95 px-4 py-2 sm:px-8">
        <div className="flex min-w-0 items-center gap-3">
          <span className="grid size-9 shrink-0 place-items-center rounded-md border-2 border-foreground bg-sun font-display text-sm">
            AA
          </span>
          <span className="truncate font-bold">Abhishek A</span>
          <span className="shrink-0 rounded bg-foreground px-2 py-1 font-pixel text-[9px] text-background">
            LVL {level}
          </span>
        </div>
        <nav
          className="flex shrink-0 items-center gap-4 text-sm font-semibold"
          aria-label="Sections"
        >
          <Clock />
          <a href="#town" className="hidden hover:text-accent sm:inline">
            Town
          </a>
          <a href="#resume" className="hover:text-accent">
            Resume
          </a>
          <button
            type="button"
            onClick={play}
            className="rounded-md bg-foreground px-3 py-2 text-background"
          >
            Play game
          </button>
        </nav>
      </header>

      <main>
        <section className="relative overflow-hidden px-4 pt-14 sm:px-8 sm:pt-20">
          <span className={`${keycap} right-[34%] top-3 rotate-12`} aria-hidden="true">
            W
          </span>
          <span className={`${keycap} right-[18%] top-[56%] -rotate-6 bg-sun`} aria-hidden="true">
            Ctrl
          </span>
          <span className={`${keycap} right-[32%] top-[58%] rotate-6`} aria-hidden="true">
            E
          </span>
          <div
            className="absolute right-[2%] top-0 hidden w-40 origin-top rotate-3 flex-col items-center lg:flex"
            aria-hidden="true"
          >
            <span className="h-72 w-0.5 bg-foreground" />
            <span className="grid aspect-square w-full place-items-center rounded-xl border-4 border-foreground bg-accent font-display text-6xl text-accent-foreground hard-shadow">
              AA
            </span>
          </div>

          <div className="relative mx-auto max-w-7xl pb-32">
            <p className="font-pixel text-xs text-accent sm:text-sm">Hi, I am</p>
            <h1
              className="mt-4 font-display text-[clamp(3.5rem,15vw,13rem)] uppercase leading-[0.85]"
              style={{ textShadow: "0.04em 0.04em 0 var(--accent)" }}
            >
              Abhishek
              <br />A
            </h1>

            <dl className="mt-10 max-w-3xl border-t-2 border-foreground">
              {ROWS.map(([k, v, sub]) => (
                <div
                  key={k}
                  className="grid gap-1 border-b-2 border-foreground py-4 sm:grid-cols-[9rem_minmax(0,1fr)]"
                >
                  <dt className="font-pixel text-[10px] leading-6 text-muted-foreground">{k}</dt>
                  <dd>
                    <b className="block text-lg">{v}</b>
                    <i className="text-sm text-muted-foreground">{sub}</i>
                  </dd>
                </div>
              ))}
            </dl>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button type="button" onClick={play} className={`${btn} bg-sun`}>
                ▶ Play the town
              </button>
              <a href="#resume" className={`${btn} bg-card`}>
                Open resume
              </a>
              <a href="#town" className="font-semibold underline underline-offset-4">
                ↓ Walk in
              </a>
            </div>
            <p className="mt-6 font-pixel text-[9px] leading-relaxed text-muted-foreground">
              WASD move · Space jump · C coffee boost · E enter
            </p>
          </div>

          <svg
            className="absolute inset-x-0 bottom-0 block h-20 w-full text-deep sm:h-28"
            viewBox="0 0 1440 110"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              fill="currentColor"
              d="M0 70c120-50 260-60 400-20s250 50 380 10 250-70 380-40 200 50 280 30v60H0z"
            />
          </svg>
        </section>

        <TownSection onLevel={setLevel} />

        <section id="resume" className="scroll-mt-16 px-4 py-20 sm:px-8">
          <div className="mx-auto max-w-7xl">
            <p className="font-pixel text-[10px] text-accent">NO GAME, JUST THE FACTS</p>
            <h2 className="mt-3 font-display text-5xl uppercase sm:text-7xl">Resume</h2>
            <div className="mt-10 grid gap-8 md:grid-cols-2">
              {BUILDINGS.filter((b) => b.id !== "arcade").map((b) => (
                <article
                  key={b.id}
                  className="rounded-xl border-2 border-foreground bg-card p-6 hard-shadow"
                >
                  <span className="font-pixel text-[10px] text-accent">
                    {b.icon} {b.eyebrow}
                  </span>
                  <h3 className="mt-2 font-display text-2xl">{b.title}</h3>
                  <p className="mb-4 mt-1 text-muted-foreground">{b.lead}</p>
                  <BuildingBody b={b} />
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t-2 border-foreground px-4 py-6 text-center font-pixel text-[9px] text-muted-foreground sm:px-8">
        ABHISHEK A · KERALA, INDIA
      </footer>
    </div>
  );
}
