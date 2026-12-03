"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { motion, useInView, useMotionValue, useReducedMotion, useTransform, type MotionValue } from "motion/react";
import Fit from "@/components/ui/Fit";

// Short looping "videos" of the Discovery Education prototype, built from the real screens in Figma. A phone
// mockup scrolls and taps through the flow, switching from the old screen to the redesign, while thin leader lines
// connect each change to a plain-text note beside the phone (after the Swiggy address onboarding reference).
// Everything is driven by one clock `t` (seconds into the loop), so a step can be replayed by setting `t`.
// The clock only runs while the demo is on screen; with reduced motion the demo rests on its `still` frame.

const IMG = "/images/case-studies/doodlelearning/prototype";

// Phone geometry, in canvas px. The screen is 230 wide; the Figma screens are 804 wide.
const W = 230;
const H = 499;
const BEZEL = 9;
const STATUS = 24;
const K = W / 804;

const CANVAS = { w: 1008, h: 600 };
const PHONE = { x: (CANVAS.w - (W + BEZEL * 2)) / 2, y: (CANVAS.h - (H + BEZEL * 2)) / 2 };
// Where the screen's top-left corner sits on the canvas.
const SCREEN = { x: PHONE.x + BEZEL, y: PHONE.y + BEZEL + STATUS };

type Keys = { at: number[]; v: number[] };
type Screen = { src: string; w: number; h: number; scroll: Keys; show: Keys };
type Box = { x: number; y: number; w: number; h: number; show: Keys }; // in screen px, after scrolling
type Note = {
  side: "left" | "right";
  text: string;
  y: number; // canvas y the line touches the screen at
  labelY?: number; // canvas y of the label's centre, when it can't sit level with the point
  card?: "red" | "green"; // soft note card (problem / change) instead of a plain label
  show: Keys;
};
type Demo = {
  duration: number;
  still: number;
  label: string;
  screens: Screen[];
  highlights: Box[];
  taps: { x: number; y: number; at: number }[];
  notes: Note[];
  phase: { at: number; after: boolean }[]; // which pill is lit
};

const S = (screenY: number) => SCREEN.y + screenY;
const fade = (a: number, b: number, len = 0.4): Keys => ({ at: [a - len, a, b, b + len], v: [0, 1, 1, 0] });
const hold = (a: number, b: number): Keys => ({ at: [a - 0.001, a, b, b + 0.001], v: [0, 1, 1, 0] });

// ── Experiment 1: SSO moved above the form ──────────────────────────────────────────────────────────────────────
// Before: the old account page (IMG_9370, 804 × 3443). Its sign-up options sit under the whole form, at 2031–2606.
// After: the redesigned page (Sign In — Mobile, 804 × 2921) with Google / Facebook / Apple at 968–1376, above it.
const BEFORE_SCROLL = 426;
const accountDemo: Demo = {
  duration: 12,
  still: 9,
  label: "Prototype: the account step before and after moving the sign-up options above the form",
  screens: [
    { src: `${IMG}/signin-before.png`, w: 804, h: 3443, scroll: { at: [0.8, 3.4], v: [0, BEFORE_SCROLL] }, show: hold(0, 5.9) },
    { src: `${IMG}/signin-after.png`, w: 804, h: 2921, scroll: { at: [0, 1], v: [0, 0] }, show: { at: [5.6, 6.2, 11.4, 12], v: [0, 1, 1, 0] } },
  ],
  highlights: [
    { x: 6, y: 2031 * K - BEFORE_SCROLL - 6, w: W - 12, h: (2606 - 2031) * K + 12, show: fade(3.9, 5.4, 0.3) },
    { x: 6, y: 968 * K - 6, w: W - 12, h: (1376 - 968) * K + 12, show: fade(6.9, 10.6, 0.3) },
  ],
  taps: [{ x: W / 2, y: 1060 * K, at: 8.6 }],
  notes: [
    { side: "left", card: "red", text: "SSO options sat below the form, making the faster signup methods less discoverable.", y: S((2031 + 2606) / 2 * K - BEFORE_SCROLL), show: fade(4.1, 5.5) },
    { side: "right", card: "green", text: "Make faster, familiar signup options prominent to reduce manual effort through familiar signup methods.", y: S((968 + 1376) / 2 * K), show: fade(7.1, 11) },
  ],
  phase: [{ at: 0, after: false }, { at: 5.9, after: true }],
};

// ── Experiment 3: plan selection, one decision at a time ────────────────────────────────────────────────────────
// Before: the old single long page (IMG_9368, 590 × 4096 export). After: "Select Type" open with the later steps
// closed (804 × 1969), then the same page with type and profile done and folded into one-line summaries above
// dividers, and the redesigned subject cards below (804 × 3873).
const KB = W / 590;
const SUBJECT_SCROLL = 120;
const planDemo: Demo = {
  duration: 17,
  still: 10.5,
  label: "Prototype: choosing a subscription before and after splitting it into smaller decisions",
  screens: [
    { src: `${IMG}/plan-before.png`, w: 590, h: 4096, scroll: { at: [0.8, 4.6], v: [0, 3120 * KB] }, show: hold(0, 5.4) },
    { src: `${IMG}/plan-after-type.png`, w: 804, h: 1969, scroll: { at: [7, 7.8], v: [0, 88] }, show: { at: [5.1, 5.6, 8.8, 9.2], v: [0, 1, 1, 0] } },
    {
      src: `${IMG}/plan-after-subject.png`,
      w: 804,
      h: 3873,
      scroll: { at: [9.2, 9.9, 13.4, 14.6], v: [0, SUBJECT_SCROLL, SUBJECT_SCROLL, 560] },
      show: { at: [8.8, 9.2, 16.4, 17], v: [0, 1, 1, 0] },
    },
  ],
  highlights: [],
  taps: [
    { x: W / 2, y: 822 * K, at: 6.4 },
    { x: W / 2, y: 1360 * K - 88, at: 8.4 },
  ],
  notes: [
    {
      side: "left",
      text: "Progressive disclosure: reveal relevant choices as parents progress through plan selection.",
      y: S(781 * K - SUBJECT_SCROLL),
      labelY: S(781 * K - SUBJECT_SCROLL) - 40,
      show: fade(10.2, 13.2),
    },
    {
      side: "left",
      text: "Page dividers: visually separate related decisions and establish a clearer hierarchy.",
      y: S(880 * K - SUBJECT_SCROLL),
      labelY: S(880 * K - SUBJECT_SCROLL) + 80,
      show: fade(10.6, 13.2),
    },
    { side: "right", text: "Card redesign: make subscription options easier to understand and compare.", y: S(1620 * K - SUBJECT_SCROLL), show: fade(11, 13.4) },
  ],
  phase: [{ at: 0, after: false }, { at: 5.4, after: true }],
};

// ── Clock ───────────────────────────────────────────────────────────────────────────────────────────────────────
function useClock(demo: Demo, running: boolean, reduce: boolean | null) {
  const t = useMotionValue(reduce ? demo.still : 0);
  useEffect(() => {
    // `?demo=4.5` freezes every demo at that second, for checking or screenshotting a single frame.
    const frozen = Number(new URLSearchParams(window.location.search).get("demo"));
    if (reduce || frozen) {
      t.set(frozen || demo.still);
      return;
    }
    if (!running) return;
    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      t.set((t.get() + Math.min(0.1, (now - last) / 1000)) % demo.duration);
      last = now;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [running, reduce, demo, t]);
  return t;
}

const useKeys = (t: MotionValue<number>, k: Keys) => useTransform(t, k.at, k.v);

// ── Pieces ──────────────────────────────────────────────────────────────────────────────────────────────────────
function ScreenLayer({ s, t }: { s: Screen; t: MotionValue<number> }) {
  const scroll = useKeys(t, s.scroll);
  const y = useTransform(scroll, (v) => -v);
  const opacity = useKeys(t, s.show);
  return (
    <motion.div className="absolute inset-x-0 top-0" style={{ y, opacity }}>
      <Image src={s.src} alt="" width={s.w} height={s.h} sizes="460px" loading="eager" className="block h-auto w-full" draggable={false} />
    </motion.div>
  );
}

function Highlight({ b, t }: { b: Box; t: MotionValue<number> }) {
  const opacity = useKeys(t, b.show);
  return (
    <motion.div
      className="pointer-events-none absolute rounded-[10px] border-2 border-[#3a60fe] bg-[#3a60fe]/[0.06] shadow-[0_0_0_4px_rgba(58,96,254,0.15)]"
      style={{ left: b.x, top: b.y, width: b.w, height: b.h, opacity }}
    />
  );
}

function Tap({ x, y, at, t }: { x: number; y: number; at: number; t: MotionValue<number> }) {
  const opacity = useTransform(t, [at - 0.25, at, at + 0.15, at + 0.55], [0, 0.9, 0.7, 0]);
  const scale = useTransform(t, [at - 0.25, at, at + 0.55], [0.6, 1, 1.6]);
  return (
    <motion.div
      className="pointer-events-none absolute h-9 w-9 rounded-full border-2 border-white bg-black/25 shadow-[0_2px_8px_rgba(0,0,0,0.3)]"
      style={{ left: x - 18, top: y - 18, opacity, scale }}
    />
  );
}

function StatusBar() {
  return (
    <div className="absolute inset-x-0 top-0 z-10 flex items-center justify-between bg-white px-6 font-body text-[11px] font-semibold text-black" style={{ height: STATUS }}>
      <span>9:41</span>
      <span className="flex items-center gap-1" aria-hidden>
        <svg width="15" height="10" viewBox="0 0 15 10"><rect x="0" y="6" width="3" height="4" rx="0.8" fill="#000" /><rect x="4" y="4" width="3" height="6" rx="0.8" fill="#000" /><rect x="8" y="2" width="3" height="8" rx="0.8" fill="#000" /><rect x="12" y="0" width="3" height="10" rx="0.8" fill="#000" /></svg>
        <svg width="20" height="10" viewBox="0 0 20 10"><rect x="0.5" y="0.5" width="16" height="9" rx="2.5" fill="none" stroke="#000" opacity="0.4" /><rect x="2" y="2" width="12" height="6" rx="1.5" fill="#000" /><rect x="17.5" y="3.5" width="1.5" height="3" rx="0.7" fill="#000" opacity="0.4" /></svg>
      </span>
    </div>
  );
}

// Light grey outline phone, as in the Swiggy reference: a thick soft-grey rim, white glass, no drop shadow.
function Phone({ demo, t }: { demo: Demo; t: MotionValue<number> }) {
  return (
    <div className="rounded-[44px] border-[7px] border-[#dadada] bg-white" style={{ padding: BEZEL - 7, width: W + BEZEL * 2 }}>
      <div className="relative overflow-hidden rounded-[35px] bg-white" style={{ width: W, height: H }}>
        <StatusBar />
        <div className="absolute inset-x-0 bottom-0 overflow-hidden" style={{ top: STATUS }}>
          {demo.screens.map((s) => (
            <ScreenLayer key={s.src} s={s} t={t} />
          ))}
          {demo.highlights.map((b, i) => (
            <Highlight key={i} b={b} t={t} />
          ))}
          {demo.taps.map((p, i) => (
            <Tap key={i} {...p} t={t} />
          ))}
        </div>
        <div className="absolute bottom-[6px] left-1/2 z-10 h-[4px] w-[86px] -translate-x-1/2 rounded-full bg-black" />
      </div>
    </div>
  );
}

// "Before / After" chip above the phone; clicking either half jumps the loop to that part.
function Phase({ demo, t, onSeek }: { demo: Demo; t: MotionValue<number>; onSeek: (s: number) => void }) {
  const [after, setAfter] = useState(false);
  useEffect(
    () =>
      t.on("change", (v) => {
        const p = [...demo.phase].reverse().find((x) => v >= x.at);
        setAfter(!!p?.after);
      }),
    [t, demo],
  );
  const start = demo.phase.find((p) => p.after)!.at;
  const item = (on: boolean, label: string, seek: number, tone: string) => (
    <button
      type="button"
      onClick={() => onSeek(seek)}
      aria-pressed={on}
      className={`rounded-full px-3 py-1 font-body text-[13px] font-semibold transition-colors duration-300 ${on ? tone : "text-[#8a8a8a] hover:text-[#393f5e]"}`}
    >
      {label}
    </button>
  );
  return (
    <div className="inline-flex gap-1 rounded-full bg-white p-1 shadow-[0_1px_2px_rgba(0,0,0,0.06)] ring-1 ring-black/[0.06]">
      {item(!after, "Before", 0, "bg-[#f8ddd8] text-[#6e211b]")}
      {item(after, "After", start, "bg-[#e3fadb] text-[#2f6b1e]")}
    </div>
  );
}

const NOTE_W = 250;
const GAP = 34; // between a label and the phone

// Soft note cards from Harshita's reference: pale green for what changed, pale red for what was wrong.
const CARD = {
  green: "rounded-[16px] bg-[#e3fadb] px-6 py-5 text-[#2f6b1e] shadow-[0_6px_16px_-6px_rgba(0,0,0,0.12)]",
  red: "rounded-[16px] bg-[#f8ddd8] px-6 py-5 text-[#6e211b] shadow-[0_6px_16px_-6px_rgba(0,0,0,0.12)]",
};
const PLAIN = "text-[#2b2b2b]";

// A plain grey leader line from the phone's rim (level with the feature) to the note, with an elbow when the
// note can't sit level with it.
function NoteLine({ n, t }: { n: Note; t: MotionValue<number> }) {
  const opacity = useKeys(t, n.show);
  const left = n.side === "left";
  const rim = left ? PHONE.x : PHONE.x + W + BEZEL * 2;
  const edge = left ? PHONE.x - GAP : PHONE.x + W + BEZEL * 2 + GAP;
  const ly = n.labelY ?? n.y;
  const elbow = left ? edge + 14 : edge - 14;
  const d = ly === n.y ? `M ${edge} ${ly} L ${rim} ${n.y}` : `M ${edge} ${ly} L ${elbow} ${ly} L ${elbow} ${n.y} L ${rim} ${n.y}`;
  return (
    <>
      <svg className="pointer-events-none absolute inset-0 overflow-visible" width={CANVAS.w} height={CANVAS.h} aria-hidden>
        <motion.path d={d} fill="none" stroke="#c9c9c9" strokeWidth={1.5} style={{ pathLength: opacity, opacity }} />
        <motion.circle cx={rim} cy={n.y} r={4} fill="#c9c9c9" style={{ opacity }} />
      </svg>
      <motion.p
        className={`absolute -translate-y-1/2 font-body text-[17px] leading-[1.5] ${n.card ? CARD[n.card] : PLAIN}`}
        style={{ opacity, top: ly, width: NOTE_W, left: left ? edge - NOTE_W : edge }}
      >
        {n.text}
      </motion.p>
    </>
  );
}

function MobileNote({ n, t }: { n: Note; t: MotionValue<number> }) {
  const shown = useKeys(t, n.show);
  const opacity = useTransform(shown, [0, 1], [0.4, 1]);
  return (
    <motion.li className={`font-body text-[15px] leading-[1.5] ${n.card ? CARD[n.card] : `${PLAIN} border-l-2 border-[#c9c9c9] pl-3`}`} style={{ opacity }}>
      {n.text}
    </motion.li>
  );
}

const demos = { account: accountDemo, plan: planDemo };

export default function PrototypeDemo({ name }: { name: keyof typeof demos }) {
  const demo = demos[name];
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.35 });
  const reduce = useReducedMotion();
  const t = useClock(demo, inView, reduce);
  const seek = (s: number) => t.set(s);
  return (
    <figure ref={ref} aria-label={demo.label} className="w-full rounded-[8px] bg-[#f8f8f8]">
      {/* Desktop and tablet: the phone with notes either side, scaled as one piece. */}
      <div className="hidden md:block">
        <Fit w={CANVAS.w} h={CANVAS.h + 56}>
          <div className="relative" style={{ width: CANVAS.w, height: CANVAS.h + 56 }}>
            <div className="absolute inset-x-0 top-6 flex justify-center">
              <Phase demo={demo} t={t} onSeek={seek} />
            </div>
            <div className="absolute inset-x-0 top-[44px]" style={{ height: CANVAS.h }}>
              <div className="absolute" style={{ left: PHONE.x, top: PHONE.y }}>
                <Phone demo={demo} t={t} />
              </div>
              {demo.notes.map((n, i) => (
                <NoteLine key={i} n={n} t={t} />
              ))}
            </div>
          </div>
        </Fit>
      </div>
      {/* Phones: the notes stack under the phone and light up as their part plays. */}
      <div className="flex flex-col items-center gap-6 px-5 py-8 md:hidden">
        <Phase demo={demo} t={t} onSeek={seek} />
        <Phone demo={demo} t={t} />
        <ul className="w-full max-w-[420px] space-y-3">
          {demo.notes.map((n, i) => (
            <MobileNote key={i} n={n} t={t} />
          ))}
        </ul>
      </div>
    </figure>
  );
}
