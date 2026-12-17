"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import CallChip from "@/components/bits/CallChip";
import s from "./home2.module.css";

/**
 * The small moving pictures inside the cards.
 *
 * Performance contract: nothing here runs while it is off screen. Each visual
 * watches itself with one IntersectionObserver; timers start and stop on that
 * signal, and CSS loops are paused through the `data-live` attribute.
 */

function prefersReducedMotion(): boolean {
  return typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/** `live` is true while the element is on screen. */
export function useLive<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [live, setLive] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setLive(entry.isIntersecting), {
      rootMargin: "0px 0px -8% 0px",
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return [ref, live] as const;
}

/** `seen` turns true the first time the element is on screen and stays true. */
export function useSeen<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setSeen(true);
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -12% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return [ref, seen] as const;
}

/* ------------------------------------------------------------------ */
/* AI calling agent: a live waveform and the action the call ends in.  */
/* ------------------------------------------------------------------ */

const BARS = Array.from({ length: 46 }, (_, i) =>
  Math.round(18 + Math.abs(Math.sin(i * 0.55) * 46) + Math.abs(Math.sin(i * 1.9) * 26)),
);

function PhoneIcon() {
  return (
    <svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M3.2 2.5h2.3l1 2.8-1.4 1a7 7 0 003.6 3.6l1-1.4 2.8 1v2.3a1.2 1.2 0 01-1.3 1.2A10.4 10.4 0 012 3.8a1.2 1.2 0 011.2-1.3z" />
    </svg>
  );
}

/** The call ends in a different booked outcome each round, one per kind of business. */
const OUTCOMES = [
  { doing: "Booking appointment", done: "Appointment booked", when: "Tue 4:30" },
  { doing: "Scheduling demo", done: "Demo scheduled", when: "Fri 11:00" },
  { doing: "Booking site visit", done: "Site visit booked", when: "Sat 11:30" },
  { doing: "Reserving table", done: "Table reserved", when: "Sat 8 pm" },
];

export function CallVisual() {
  const [ref, live] = useLive<HTMLDivElement>();
  const [status, setStatus] = useState<"running" | "done">("running");
  const [secs, setSecs] = useState(42);
  const [round, setRound] = useState(0);

  useEffect(() => {
    if (!live) return;
    if (prefersReducedMotion()) {
      setStatus("done");
      return;
    }
    let current: "running" | "done" = "running";
    setStatus(current);
    setSecs(38);
    let flip: ReturnType<typeof setTimeout>;
    const schedule = () => {
      flip = setTimeout(
        () => {
          current = current === "running" ? "done" : "running";
          setStatus(current);
          if (current === "running") {
            setSecs(38);
            setRound((n) => n + 1);
          }
          schedule();
        },
        current === "running" ? 2600 : 3600,
      );
    };
    schedule();
    const tick = setInterval(() => setSecs((n) => (current === "running" ? n + 1 : n)), 1000);
    return () => {
      clearTimeout(flip);
      clearInterval(tick);
    };
  }, [live]);

  return (
    <div ref={ref} className={s.call} data-live={live || undefined}>
      <div className={s.callBar}>
        <span>Live call</span>
        <small>00:{String(secs % 60).padStart(2, "0")}</small>
      </div>
      <div className={s.wave} data-done={status === "done" || undefined} aria-hidden="true">
        {BARS.map((h, i) => (
          <i key={i} style={{ height: `${h}%`, animationDelay: `${(i * 53) % 900}ms` }} />
        ))}
      </div>
      <div className={s.callChip}>
        <CallChip
          icon={<PhoneIcon />}
          name={status === "done" ? OUTCOMES[round % OUTCOMES.length].done : OUTCOMES[round % OUTCOMES.length].doing}
          argument={OUTCOMES[round % OUTCOMES.length].when}
          status={status}
          expectedMs={2600}
          surfaceColor="#ffffff"
          color="#0a0a0a"
          progressColor="#2b5cff"
          progressOpacity={0.16}
          doneColor="#2b5cff"
          showTimer={false}
        />
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* WhatsApp agent: a short exchange that plays itself.                 */
/* ------------------------------------------------------------------ */

export function ChatVisual() {
  const [ref, live] = useLive<HTMLDivElement>();
  // 0 empty · 1 question · 2 typing · 3 reply · 4 file and timestamp
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (!live) return;
    if (prefersReducedMotion()) {
      setStep(4);
      return;
    }
    const waits = [500, 900, 1300, 800, 4200];
    let i = 0;
    setStep(0);
    let timer = setTimeout(function next() {
      i = (i + 1) % waits.length;
      setStep(i);
      timer = setTimeout(next, waits[i]);
    }, waits[0]);
    return () => clearTimeout(timer);
  }, [live]);

  return (
    <div ref={ref} className={s.chat} aria-hidden="true">
      <div className={`${s.bub} ${s.bubIn}`} data-on={step >= 1 || undefined}>
        Hi, what are your charges? Can I book for tomorrow?
      </div>
      <div className={s.replyRow}>
        <div className={s.typing} data-on={step === 2 || undefined}>
          <i />
          <i />
          <i />
        </div>
        <div className={`${s.bub} ${s.bubOut}`} data-on={step >= 3 || undefined}>
          Sharing the price list now. Tomorrow 11 am is free. Shall I book it?
        </div>
      </div>
      <div className={s.file} data-on={step >= 4 || undefined}>
        <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round">
          <path d="M4 1.8h5l3 3v9.4H4z" />
          <path d="M9 1.8v3h3" />
        </svg>
        Price-list.pdf
      </div>
      <div className={s.chatMeta} data-on={step >= 4 || undefined}>
        Replied in 4 seconds · 11:48 pm
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 3D Booking: a stylised tower; a cursor picks flats one by one.      */
/* ------------------------------------------------------------------ */

/**
 * The tower is an isometric drawing, not a 3D scene: two visible walls and a
 * roof, built floor by floor from plain SVG polygons. That keeps it sharp at
 * any size and costs nothing to animate (only opacity, fill and transform).
 *
 * Geometry: `a` runs along the right wall, `b` along the left wall, `k` is
 * the floor. One unit is one flat wide.
 */
const ISO = { nx: 4, ny: 3, floors: 6, ex: 20.78, ey: 12, fh: 20, ox: 129.6, oy: 212 };

function iso(a: number, b: number, k: number): [number, number] {
  return [ISO.ox + (a - b) * ISO.ex, ISO.oy - (a + b) * ISO.ey - k * ISO.fh];
}
const poly = (points: [number, number][]) => points.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(" ");

type Flat = { id: string; face: "r" | "l"; col: number; k: number; points: string; cx: number; cy: number; no: string };

const GAP = 0.13; // gap between flats, as a share of one flat
const GAP_V = 0.17;

const FLATS: Flat[] = [];
for (let k = 0; k < ISO.floors; k++) {
  for (let col = 0; col < ISO.nx; col++) {
    const [cx, cy] = iso(col + 0.5, 0, k + 0.5);
    FLATS.push({
      id: `r${col}-${k}`,
      face: "r",
      col,
      k,
      cx,
      cy,
      no: `${9 + k}${String(col + 1).padStart(2, "0")}`,
      points: poly([
        iso(col + GAP, 0, k + GAP_V),
        iso(col + 1 - GAP, 0, k + GAP_V),
        iso(col + 1 - GAP, 0, k + 1 - GAP_V),
        iso(col + GAP, 0, k + 1 - GAP_V),
      ]),
    });
  }
  for (let col = 0; col < ISO.ny; col++) {
    const [cx, cy] = iso(0, col + 0.5, k + 0.5);
    FLATS.push({
      id: `l${col}-${k}`,
      face: "l",
      col,
      k,
      cx,
      cy,
      no: `${9 + k}${String(ISO.nx + col + 1).padStart(2, "0")}`,
      points: poly([
        iso(0, col + GAP, k + GAP_V),
        iso(0, col + 1 - GAP, k + GAP_V),
        iso(0, col + 1 - GAP, k + 1 - GAP_V),
        iso(0, col + GAP, k + 1 - GAP_V),
      ]),
    });
  }
}

/** One band of each wall per floor, so the tower can assemble floor by floor. */
const WALLS = Array.from({ length: ISO.floors }, (_, k) => ({
  right: poly([iso(0, 0, k), iso(ISO.nx, 0, k), iso(ISO.nx, 0, k + 1), iso(0, 0, k + 1)]),
  left: poly([iso(0, 0, k), iso(0, ISO.ny, k), iso(0, ISO.ny, k + 1), iso(0, 0, k + 1)]),
}));
const ROOF = poly([
  iso(0, 0, ISO.floors),
  iso(ISO.nx, 0, ISO.floors),
  iso(ISO.nx, ISO.ny, ISO.floors),
  iso(0, ISO.ny, ISO.floors),
]);

/** Ground grid under the tower. */
const GROUND: string[] = [];
for (let a = -1; a <= ISO.nx + 1; a++) {
  const [x1, y1] = iso(a, -1, 0);
  const [x2, y2] = iso(a, ISO.ny + 1, 0);
  GROUND.push(`M${x1.toFixed(1)} ${y1.toFixed(1)}L${x2.toFixed(1)} ${y2.toFixed(1)}`);
}
for (let b = -1; b <= ISO.ny + 1; b++) {
  const [x1, y1] = iso(-1, b, 0);
  const [x2, y2] = iso(ISO.nx + 1, b, 0);
  GROUND.push(`M${x1.toFixed(1)} ${y1.toFixed(1)}L${x2.toFixed(1)} ${y2.toFixed(1)}`);
}

const SOLD = new Set(["r0-0", "r3-0", "l1-0", "r1-1", "l2-1", "r2-2", "l0-3", "r3-3", "r0-4", "l1-5", "r1-5"]);
/** The flats the cursor visits, in order. */
const PICKS = ["r2-4", "l1-2", "r0-5", "l2-4", "r3-1", "l0-1"];

type PickPhase = "move" | "click" | "held";

export function TowerVisual() {
  const [ref, live] = useLive<HTMLDivElement>();
  const [pick, setPick] = useState(0);
  const [phase, setPhase] = useState<PickPhase>("move");

  useEffect(() => {
    if (!live) return;
    if (prefersReducedMotion()) {
      setPhase("held");
      return;
    }
    let timer: ReturnType<typeof setTimeout>;
    const run = (next: PickPhase) => {
      setPhase(next);
      if (next === "move") timer = setTimeout(() => run("click"), 950);
      else if (next === "click") timer = setTimeout(() => run("held"), 420);
      else
        timer = setTimeout(() => {
          setPick((n) => (n + 1) % PICKS.length);
          run("move");
        }, 1500);
    };
    run("move");
    return () => clearTimeout(timer);
  }, [live]);

  const current = FLATS.find((f) => f.id === PICKS[pick]) ?? FLATS[0];
  // The two flats picked before this one stay marked as taken.
  const taken = new Set([
    PICKS[(pick + PICKS.length - 1) % PICKS.length],
    PICKS[(pick + PICKS.length - 2) % PICKS.length],
  ]);
  const chosen = phase !== "move";

  return (
    <div ref={ref} className={s.bldg} data-live={live || undefined} aria-hidden="true">
      <svg viewBox="0 0 280 250" width="280" height="250">
        <defs>
          <linearGradient id="h2-wall-r" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#22388f" />
            <stop offset="1" stopColor="#101d52" />
          </linearGradient>
          <linearGradient id="h2-wall-l" x1="1" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#14235f" />
            <stop offset="1" stopColor="#0a1233" />
          </linearGradient>
          <radialGradient id="h2-ground-fade" cx="0.46" cy="0.72" r="0.5">
            <stop offset="0.35" stopColor="#fff" />
            <stop offset="1" stopColor="#fff" stopOpacity="0" />
          </radialGradient>
          <mask id="h2-ground-mask">
            <rect width="280" height="250" fill="url(#h2-ground-fade)" />
          </mask>
        </defs>

        <g mask="url(#h2-ground-mask)">
          <path d={GROUND.join("")} className={s.ground} />
        </g>

        {WALLS.map((wall, k) => (
          <g key={k} className={s.floor} style={{ "--k": k } as CSSProperties}>
            <polygon points={wall.left} fill="url(#h2-wall-l)" className={s.wall} />
            <polygon points={wall.right} fill="url(#h2-wall-r)" className={s.wall} />
            {FLATS.filter((f) => f.k === k).map((f) => (
              <polygon
                key={f.id}
                points={f.points}
                className={s.flat}
                data-face={f.face}
                data-sold={SOLD.has(f.id) || undefined}
                data-taken={taken.has(f.id) || undefined}
                data-hover={(f.id === current.id && !chosen) || undefined}
                data-on={(f.id === current.id && chosen) || undefined}
              />
            ))}
          </g>
        ))}
        <g className={s.floor} style={{ "--k": ISO.floors } as CSSProperties}>
          <polygon points={ROOF} className={s.roof} />
        </g>
      </svg>

      {chosen && (
        <span key={`${pick}`} className={s.ripple} style={{ left: current.cx, top: current.cy }} />
      )}
      <span
        className={s.flatTip}
        data-chosen={chosen || undefined}
        style={{ transform: `translate(${current.cx.toFixed(1)}px, ${(current.cy - 15).toFixed(1)}px) translate(-50%, -100%)` }}
      >
        Flat {current.no}
        <em>{chosen ? "Selected" : "Available"}</em>
      </span>
      <svg
        className={s.pointer}
        data-press={phase === "click" || undefined}
        viewBox="0 0 20 20"
        style={{ transform: `translate(${(current.cx + 2).toFixed(1)}px, ${(current.cy + 2).toFixed(1)}px)` }}
      >
        <path d="M2 1.500l13.500 6.800-5.700 1.700-1.900 5.700z" />
      </svg>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Guardrails: every route passes through the check.                   */
/* ------------------------------------------------------------------ */

const ROUTES = [
  "M0 58h82c20 0 20 52 40 52h30",
  "M0 110h152",
  "M0 162h82c20 0 20-52 40-52h30",
  "M208 110h30c20 0 20-52 40-52h82",
  "M208 110h152",
  "M208 110h30c20 0 20 52 40 52h82",
];

export function GuardVisual() {
  const [ref, live] = useLive<HTMLDivElement>();
  return (
    <div ref={ref} className={s.guard} data-live={live || undefined} aria-hidden="true">
      <svg viewBox="0 0 360 220" fill="none">
        <defs>
          <linearGradient id="h2-guard-fade" x1="0" x2="1">
            <stop offset="0" stopColor="#fff" stopOpacity="0" />
            <stop offset=".25" stopColor="#fff" />
            <stop offset=".75" stopColor="#fff" />
            <stop offset="1" stopColor="#fff" stopOpacity="0" />
          </linearGradient>
          <mask id="h2-guard-mask">
            <rect width="360" height="220" fill="url(#h2-guard-fade)" />
          </mask>
        </defs>
        <g mask="url(#h2-guard-mask)">
          {ROUTES.map((d) => (
            <path key={d} d={d} stroke="rgba(255,255,255,.22)" strokeWidth="1" />
          ))}
          {ROUTES.map((d, i) => (
            <path key={`flow-${d}`} d={d} className={s.flowLine} style={{ animationDelay: `${i * 0.35}s` }} pathLength={100} />
          ))}
          {[44, 96, 148].map((y) => (
            <g key={y} stroke="rgba(255,255,255,.22)" fill="#111114">
              <rect x="22" y={y} width="44" height="28" rx="8" />
              <rect x="294" y={y} width="44" height="28" rx="8" />
            </g>
          ))}
        </g>
        <rect className={s.shield} x="150" y="80" width="60" height="60" rx="16" fill="#2b5cff" />
        <path d="M180 94l13 5.500v9c0 8.200-5.500 14.600-13 17.500-7.500-2.900-13-9.300-13-17.500v-9z" fill="rgba(255,255,255,.18)" stroke="#fff" strokeWidth="1.3" strokeLinejoin="round" />
        <path d="M174.500 110l4 4 7-7.500" stroke="#fff" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </div>
  );
}
