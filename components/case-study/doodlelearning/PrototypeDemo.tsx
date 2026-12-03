"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { motion, useInView, useMotionValue, useReducedMotion, useTransform, type MotionValue } from "motion/react";
import Fit from "@/components/ui/Fit";

// Short looping "videos" of the Discovery Education prototype, built from the real screens in Figma. Two phone
// mockups sit side by side, the old flow on the left and the redesign on the right, each scrolling and tapping
// through its own part while thin leader lines connect each change to a note on the outer side (after the Swiggy
// address onboarding reference). Both phones run off one clock `t` (seconds into the loop), so they stay in step.
// The clock only runs while the demo is on screen; with reduced motion the demo rests on its `still` frame.

const IMG = "/images/case-studies/doodlelearning/prototype";

// Phone geometry, in canvas px. The screen is 230 wide; the Figma screens are 804 wide.
const W = 230;
const H = 499;
const BEZEL = 9;
const STATUS = 24;
const K = W / 804;
const PHONE_W = W + BEZEL * 2;

const NOTE_W = 250;
const GAP = 34; // between a label and the phone
const MARGIN = 24;

const CANVAS = { w: 1200, h: 610 };
const PHONE_Y = 64;
const PHONE_X = { before: MARGIN + NOTE_W + GAP, after: CANVAS.w - MARGIN - NOTE_W - GAP - PHONE_W };
// Canvas y of the screen's top edge (both phones sit at the same height).
const SCREEN_Y = PHONE_Y + BEZEL + STATUS;

type Keys = { at: number[]; v: number[] };
type Screen = { src: string; w: number; h: number; scroll: Keys; show: Keys };
type Box = { x: number; y: number; w: number; h: number; show: Keys }; // in screen px, after scrolling
type Note = {
  title?: string; // bold first line, for card notes
  text: string;
  y: number; // canvas y the line touches the screen at
  labelY?: number; // canvas y of the label's centre, when it can't sit level with the point
  card?: "red" | "green"; // soft note card (problem / change) instead of a plain label
};
type Part = { screens: Screen[]; highlights: Box[]; taps: { x: number; y: number; at: number }[]; notes: Note[] };
type Demo = { duration: number; still: number; label: string; before: Part; after: Part };
type Side = "before" | "after";

const S = (screenY: number) => SCREEN_Y + screenY;
const fade = (a: number, b: number, len = 0.4): Keys => ({ at: [a - len, a, b, b + len], v: [0, 1, 1, 0] });
// A screen that's on for the whole loop, dipping out at the seam so the restart isn't a jump.
const loop = (d: number): Keys => ({ at: [0, 0.3, d - 0.4, d], v: [0, 1, 1, 0] });

// ── Experiment 1: SSO moved above the form ──────────────────────────────────────────────────────────────────────
// Before: the old account page (IMG_9370, 804 × 3443). Its sign-up options sit under the whole form, at 2031–2606.
// After: the redesigned page (Sign In — Mobile, 804 × 2921) with Google / Facebook / Apple at 968–1376, above it.
const BEFORE_SCROLL = 426;
const ACCOUNT_LOOP = 7;
const accountDemo: Demo = {
  duration: ACCOUNT_LOOP,
  still: 5,
  label: "Prototype: the account step before and after moving the sign-up options above the form",
  before: {
    screens: [{ src: `${IMG}/signin-before.png`, w: 804, h: 3443, scroll: { at: [0.7, 3], v: [0, BEFORE_SCROLL] }, show: loop(ACCOUNT_LOOP) }],
    highlights: [{ x: 6, y: 2031 * K - BEFORE_SCROLL - 6, w: W - 12, h: (2606 - 2031) * K + 12, show: fade(3.4, 6.2, 0.3) }],
    taps: [],
    notes: [{ card: "red", text: "SSO options sat below the form, making the faster signup methods less discoverable.", y: S(((2031 + 2606) / 2) * K - BEFORE_SCROLL) }],
  },
  after: {
    screens: [{ src: `${IMG}/signin-after.png`, w: 804, h: 2921, scroll: { at: [0, 1], v: [0, 0] }, show: loop(ACCOUNT_LOOP) }],
    highlights: [{ x: 6, y: 968 * K - 6, w: W - 12, h: (1376 - 968) * K + 12, show: fade(1.4, 6.2, 0.3) }],
    taps: [{ x: W / 2, y: 1060 * K, at: 3.2 }],
    notes: [
      { card: "green", text: "Make faster, familiar signup options prominent to reduce manual effort through familiar signup methods.", y: S(((968 + 1376) / 2) * K) },
    ],
  },
};

// ── Experiment 3: plan selection, one decision at a time ────────────────────────────────────────────────────────
// Before: the old single long page (IMG_9368, 590 × 4096 export). After: "Select Type" open with the later steps
// closed (804 × 1969), then the same page with type and profile done and folded into one-line summaries above
// dividers, and the redesigned subject cards below (804 × 3873).
const KB = W / 590;
const SUBJECT_SCROLL = 120;
const PLAN_LOOP = 12;
const DECISIONS = 830; // plan-before scroll (export px) that frames "Select a plan" down to "Select a subject"
const planDemo: Demo = {
  duration: PLAN_LOOP,
  still: 7,
  label: "Prototype: choosing a subscription before and after splitting it into smaller decisions",
  before: {
    // Holds on the four stacked decisions (plan, type, child profile, subject) so the notes line up, then runs on
    // down the page.
    screens: [{ src: `${IMG}/plan-before.png`, w: 590, h: 4096, scroll: { at: [0.8, 2.4, 8, 10.8], v: [0, DECISIONS * KB, DECISIONS * KB, 3120 * KB] }, show: loop(PLAN_LOOP) }],
    highlights: [],
    taps: [],
    notes: [
      {
        card: "red",
        title: "Too many decisions at once",
        text: "Parents were presented with four decisions upfront, potentially increasing cognitive load and making plan selection feel overwhelming.",
        y: S((1150 - DECISIONS) * KB),
        labelY: S((1150 - DECISIONS) * KB) - 40,
      },
      {
        card: "red",
        title: "Related decisions were disconnected",
        text: "Billing frequency and subscription options were separated by child setup, making it harder for parents to evaluate their subscription as a whole.",
        y: S((1500 - DECISIONS) * KB),
        labelY: S((1500 - DECISIONS) * KB) + 110,
      },
    ],
  },
  after: {
    screens: [
      { src: `${IMG}/plan-after-type.png`, w: 804, h: 1969, scroll: { at: [1.6, 2.4], v: [0, 88] }, show: { at: [0, 0.3, 3.4, 3.8], v: [0, 1, 1, 0] } },
      {
        src: `${IMG}/plan-after-subject.png`,
        w: 804,
        h: 3873,
        scroll: { at: [3.8, 4.5, 9.4, 10.8], v: [0, SUBJECT_SCROLL, SUBJECT_SCROLL, 560] },
        show: { at: [3.4, 3.8, PLAN_LOOP - 0.4, PLAN_LOOP], v: [0, 1, 1, 0] },
      },
    ],
    highlights: [],
    taps: [
      { x: W / 2, y: 822 * K, at: 1 },
      { x: W / 2, y: 1360 * K - 88, at: 3 },
    ],
    notes: [
      {
        text: "Progressive disclosure: reveal relevant choices as parents progress through plan selection.",
        y: S(781 * K - SUBJECT_SCROLL),
        labelY: S(781 * K - SUBJECT_SCROLL) - 50,
      },
      {
        text: "Page dividers: visually separate related decisions and establish a clearer hierarchy.",
        y: S(880 * K - SUBJECT_SCROLL),
        labelY: S(880 * K - SUBJECT_SCROLL) + 80,
      },
      { text: "Card redesign: make subscription options easier to understand and compare.", y: S(1620 * K - SUBJECT_SCROLL) + 30 },
    ],
  },
};

// ── Experiment 3, part two: the subscription cards ──────────────────────────────────────────────────────────────
// Before: the old cards (plan-before, 590 wide; DoodleMaths starts at ~1705). After: the redesigned cards with
// "what's included" bullets (plan-after-subject; Doodle Bundle from ~1275, its bullets at ~1605).
const CARDS_LOOP = 10;
const OLD_CARDS = 1690;
const NEW_CARDS = 1220;
const cardsDemo: Demo = {
  duration: CARDS_LOOP,
  still: 3,
  label: "Prototype: the subscription cards before and after adding what each plan includes",
  before: {
    screens: [{ src: `${IMG}/plan-before.png`, w: 590, h: 4096, scroll: { at: [5, 7], v: [OLD_CARDS * KB, 2072 * KB] }, show: loop(CARDS_LOOP) }],
    highlights: [],
    taps: [],
    notes: [
      {
        card: "red",
        title: "Limited product education",
        text: "The cards communicated pricing and app names but offered little insight into what children would gain, making it harder for parents new to Doodle to make an informed choice.",
        y: S((1964 - OLD_CARDS) * KB),
      },
    ],
  },
  after: {
    screens: [{ src: `${IMG}/plan-after-subject.png`, w: 804, h: 3873, scroll: { at: [5, 7], v: [NEW_CARDS * K, 1460 * K] }, show: loop(CARDS_LOOP) }],
    highlights: [],
    taps: [],
    notes: [
      {
        card: "green",
        title: "Clearer product value",
        text: "We added short descriptions highlighting what's included and how Doodle supports children's learning, helping parents who are new to the product make a more informed subscription choice.",
        y: S((1605 - NEW_CARDS) * K),
      },
    ],
  },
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
function Phone({ part, t }: { part: Part; t: MotionValue<number> }) {
  return (
    <div className="rounded-[44px] border-[7px] border-[#dadada] bg-white" style={{ padding: BEZEL - 7, width: PHONE_W }}>
      <div className="relative overflow-hidden rounded-[35px] bg-white" style={{ width: W, height: H }}>
        <StatusBar />
        <div className="absolute inset-x-0 bottom-0 overflow-hidden" style={{ top: STATUS }}>
          {part.screens.map((s) => (
            <ScreenLayer key={s.src} s={s} t={t} />
          ))}
          {part.highlights.map((b, i) => (
            <Highlight key={i} b={b} t={t} />
          ))}
          {part.taps.map((p, i) => (
            <Tap key={i} {...p} t={t} />
          ))}
        </div>
        <div className="absolute bottom-[6px] left-1/2 z-10 h-[4px] w-[86px] -translate-x-1/2 rounded-full bg-black" />
      </div>
    </div>
  );
}

// A plain caption over each phone. Not a control: both phones always play.
const CAPTION = { before: "Before", after: "After" };
const CAPTION_TONE = { before: "text-[#b0463b]", after: "text-[#3f8a2a]" };
function Caption({ side }: { side: Side }) {
  return <p className={`font-body text-[13px] font-bold uppercase leading-none tracking-[0.12em] ${CAPTION_TONE[side]}`}>{CAPTION[side]}</p>;
}

// Soft note cards from Harshita's reference: pale green for what changed, pale red for what was wrong.
const CARD = {
  green: "rounded-[16px] bg-[#e3fadb] px-6 py-5 text-[#2f6b1e]",
  red: "rounded-[16px] bg-[#f8ddd8] px-6 py-5 text-[#6e211b]",
};
const PLAIN = "text-[#2b2b2b]";

// A plain grey leader line from the phone's rim (level with the feature) to the note on the phone's outer side,
// with an elbow when the note can't sit level with it. Before notes sit on the left, after notes on the right.
function NoteLine({ n, side }: { n: Note; side: Side }) {
  const left = side === "before";
  const x = PHONE_X[side];
  const rim = left ? x : x + PHONE_W;
  const edge = left ? x - GAP : x + PHONE_W + GAP;
  const ly = n.labelY ?? n.y;
  const elbow = left ? edge + 14 : edge - 14;
  const d = ly === n.y ? `M ${edge} ${ly} L ${rim} ${n.y}` : `M ${edge} ${ly} L ${elbow} ${ly} L ${elbow} ${n.y} L ${rim} ${n.y}`;
  return (
    <>
      <svg className="pointer-events-none absolute inset-0 overflow-visible" width={CANVAS.w} height={CANVAS.h} aria-hidden>
        <path d={d} fill="none" stroke="#c9c9c9" strokeWidth={1.5} />
        <circle cx={rim} cy={n.y} r={4} fill="#c9c9c9" />
      </svg>
      <p
        className={`absolute -translate-y-1/2 font-body text-[16px] leading-[1.5] ${n.card ? CARD[n.card] : PLAIN}`}
        style={{ top: ly, width: NOTE_W, left: left ? edge - NOTE_W : edge }}
      >
        {n.title && <b className="mb-1 block font-semibold">{n.title}</b>}
        {n.text}
      </p>
    </>
  );
}

function MobileNote({ n }: { n: Note }) {
  return <li className={`font-body text-[15px] leading-[1.5] ${n.card ? CARD[n.card] : `${PLAIN} border-l-2 border-[#c9c9c9] pl-3`}`}>
      {n.title && <b className="mb-1 block font-semibold">{n.title}</b>}
      {n.text}
    </li>;
}

const demos = { account: accountDemo, plan: planDemo, cards: cardsDemo };
const SIDES: Side[] = ["before", "after"];

export default function PrototypeDemo({ name }: { name: keyof typeof demos }) {
  const demo = demos[name];
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.35 });
  const reduce = useReducedMotion();
  const t = useClock(demo, inView, reduce);
  return (
    <figure ref={ref} aria-label={demo.label} className="w-full overflow-hidden rounded-[16px] bg-[#f6f6f6]">
      {/* Desktop and tablet: both phones side by side, notes on their outer sides, scaled as one piece. */}
      <div className="hidden md:block">
        <Fit w={CANVAS.w} h={CANVAS.h}>
          <div className="relative" style={{ width: CANVAS.w, height: CANVAS.h }}>
            {SIDES.map((side) => (
              <div key={side}>
                <div className="absolute flex justify-center" style={{ left: PHONE_X[side], top: PHONE_Y - 36, width: PHONE_W }}>
                  <Caption side={side} />
                </div>
                <div className="absolute" style={{ left: PHONE_X[side], top: PHONE_Y }}>
                  <Phone part={demo[side]} t={t} />
                </div>
                {demo[side].notes.map((n, i) => (
                  <NoteLine key={i} n={n} side={side} />
                ))}
              </div>
            ))}
          </div>
        </Fit>
      </div>
      {/* Phones: before, then after, each with its notes underneath lighting up as their part plays. */}
      <div className="flex flex-col items-center gap-10 px-5 py-8 md:hidden">
        {SIDES.map((side) => (
          <div key={side} className="flex w-full flex-col items-center gap-4">
            <Caption side={side} />
            <Phone part={demo[side]} t={t} />
            {demo[side].notes.length > 0 && (
              <ul className="w-full max-w-[420px] space-y-3">
                {demo[side].notes.map((n, i) => (
                  <MobileNote key={i} n={n} />
                ))}
              </ul>
            )}
          </div>
        ))}
      </div>
    </figure>
  );
}
