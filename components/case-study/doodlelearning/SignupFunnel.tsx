"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useMotionValue, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react";

// The old free-trial sign-up flow as a staircase of four screens (Problem section, "Before" side of the toggle).
// It plays along with the scroll: the parent and child start happy on the plan screen, the dashed "Commitment"
// arc draws across, each later step steps down, the drop-off figures count up, and they end up unhappy at payment.
// Laid out on the 1008 × 574 canvas of Harshita's design; with reduced motion everything shows in its end state.

export const FUNNEL_H = 574;

const IMG = "/images/case-studies/doodlelearning";
const RED = "#d61f1f"; // Bloom design-system red, 4.9:1 on the panel
const MUTED = "#6e6e6e"; // eyebrow grey, 5.1:1

// Four phones, 218 wide, each one 233 to the right of and 44 below the last.
const SCREEN_W = 218.3;
const screens = [
  { x: 46.1, y: 77.6, src: `${IMG}/funnel/screen-selection.webp`, w: 352, h: 812, faded: false },
  { x: 279, y: 121.3, src: `${IMG}/funnel/screen-account.webp`, w: 352, h: 740, faded: false }, // already faded in the artwork
  { x: 511.9, y: 165, src: `${IMG}/sections/sections-03.png`, w: 1206, h: 2426, faded: true },
  { x: 744.8, y: 208.7, src: `${IMG}/sections/sections-04.png`, w: 1206, h: 2494, faded: false },
] as const;

// Scroll progress (0 → 1) at which each piece arrives.
const T = {
  screens: [
    [0, 0.2],
    [0.28, 0.44],
    [0.44, 0.6],
    [0.64, 0.8],
  ],
  happy: [0.1, 0.26],
  arc: [0.2, 0.7],
  commitment: [0.5, 0.64],
  signIn: [0.54, 0.7],
  payment: [0.74, 0.9],
  sad: [0.84, 1],
} as const;

// Arc from beside the happy family, over the top, down towards the payment screen.
const ARC = { x0: 314, y0: 58, c1x: 430, c1y: 12, c2x: 655, c2y: 22, x1: 787, y1: 158 };
const ARC_D = `M ${ARC.x0} ${ARC.y0} C ${ARC.c1x} ${ARC.c1y}, ${ARC.c2x} ${ARC.c2y}, ${ARC.x1} ${ARC.y1}`;
const arrowHead = (() => {
  const a = Math.atan2(ARC.y1 - ARC.c2y, ARC.x1 - ARC.c2x);
  const p = (d: number) => `${ARC.x1 - 9 * Math.cos(a + d)} ${ARC.y1 - 9 * Math.sin(a + d)}`;
  return `M ${p(0.5)} L ${ARC.x1} ${ARC.y1} L ${p(-0.5)}`;
})();

function useRise(p: MotionValue<number>, [a, b]: readonly [number, number], dy = 36) {
  return {
    opacity: useTransform(p, [a, a + (b - a) * 0.6], [0, 1]),
    y: useTransform(p, [a, b], [dy, 0]),
  };
}

function DropOff({ p, at, x, y, label, value }: { p: MotionValue<number>; at: readonly [number, number]; x: number; y: number; label: string; value: number }) {
  const rise = useRise(p, at, 12);
  const text = useTransform(p, [at[0], at[1]], [0, value], { clamp: true });
  const shown = useTransform(text, (v) => `-${v.toFixed(1)}`);
  return (
    <motion.div aria-hidden className="absolute font-body" style={{ left: x, top: y, color: RED, ...rise }}>
      <p className="m-0 whitespace-nowrap text-[15px] font-medium leading-[18px]">{label}</p>
      <motion.p className="m-0 mt-[2px] text-[22px] font-semibold leading-[26px] tracking-[-0.01em] tabular-nums">{shown}</motion.p>
    </motion.div>
  );
}

export default function SignupFunnel() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.9", "end 0.8"] });
  const done = useMotionValue(1);
  const p = reduce ? done : scrollYProgress;

  const s0 = useRise(p, T.screens[0]);
  const s1 = useRise(p, T.screens[1]);
  const s2 = useRise(p, T.screens[2]);
  const s3 = useRise(p, T.screens[3]);
  const rises = [s0, s1, s2, s3];
  const veil = useTransform(p, [T.signIn[0], T.signIn[1]], [0, 0.5]);

  const happyScale = useTransform(p, [T.happy[0], T.happy[1]], [0.7, 1]);
  const happyOpacity = useTransform(p, [T.happy[0], T.happy[0] + 0.08], [0, 1]);
  const arc = useTransform(p, [T.arc[0], T.arc[1]], [0, 1]);
  const arrowOpacity = useTransform(p, [T.arc[1] - 0.04, T.arc[1]], [0, 1]);
  const commitment = useRise(p, T.commitment, 8);
  const sad = useRise(p, T.sad, 14);
  const sadScale = useTransform(p, [T.sad[0], T.sad[1]], [0.85, 1]);
  // The battery flickers twice as it lands, then stays low.
  const battery = useTransform(p, [0.9, 0.93, 0.95, 0.97, 1], [0, 1, 0.25, 1, 1]);

  return (
    <figure ref={ref} className="relative m-0 h-full w-full overflow-hidden rounded-[8px] border border-black/10 bg-[#f8f8f8]">
      <figcaption className="sr-only">
        The original four-step free-trial sign-up: choose a plan, create an account, review the order summary, then add payment details. A parent and
        child start out happy at plan selection. 94.5% of parents dropped off at sign-in and 88.9% at payment, where the same parent and child look
        let down. A dashed arc labelled Commitment spans the flow from the first step to the payment step.
      </figcaption>

      {screens.map((s, i) => (
        <motion.div
          key={s.src}
          aria-hidden
          className="absolute overflow-hidden rounded-[18px] border-2 border-[#c6c6c6] bg-white"
          style={{ left: s.x, top: s.y, width: SCREEN_W, height: FUNNEL_H - s.y + 20, ...rises[i] }}
        >
          <Image src={s.src} alt="" width={s.w} height={s.h} sizes="220px" className="block h-auto w-full max-w-none" />
          {s.faded && <motion.span className="absolute inset-0 bg-white" style={{ opacity: veil }} />}
        </motion.div>
      ))}

      <svg aria-hidden className="pointer-events-none absolute inset-0 h-full w-full overflow-visible" viewBox={`0 0 1008 ${FUNNEL_H}`}>
        <defs>
          <mask id="funnel-arc-mask" maskUnits="userSpaceOnUse">
            <motion.path d={ARC_D} fill="none" stroke="#fff" strokeWidth={6} style={{ pathLength: arc }} />
          </mask>
        </defs>
        <path d={ARC_D} fill="none" stroke="#a9a9a9" strokeWidth={1.5} strokeDasharray="6 6" strokeLinecap="round" mask="url(#funnel-arc-mask)" />
        <motion.path d={arrowHead} fill="none" stroke="#a9a9a9" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" style={{ opacity: arrowOpacity }} />
      </svg>

      <motion.p
        aria-hidden
        className="absolute m-0 font-body text-[16px] font-semibold leading-[20px]"
        style={{ left: 700, top: 66, color: MUTED, ...commitment }}
      >
        Commitment
      </motion.p>

      <motion.div aria-hidden className="absolute origin-bottom" style={{ left: 225.6, top: 37, width: 103.1, opacity: happyOpacity, scale: happyScale }}>
        <Image src={`${IMG}/funnel/family-happy.webp`} alt="" width={170} height={125} sizes="104px" className="block h-auto w-full" />
      </motion.div>

      <DropOff p={p} at={T.signIn} x={520.4} y={112} label="Drop-off at Sign-in" value={94.5} />
      <DropOff p={p} at={T.payment} x={755.7} y={156} label="Drop-off at Payment" value={88.9} />

      <motion.div aria-hidden className="absolute origin-bottom" style={{ left: 901.9, top: 235.3, width: 103.1, ...sad, scale: sadScale }}>
        <Image src={`${IMG}/funnel/family-let-down.webp`} alt="" width={170} height={160} sizes="104px" className="block h-auto w-full" />
      </motion.div>
      <motion.svg aria-hidden className="absolute" style={{ left: 950, top: 236, opacity: battery }} width="34" height="18" viewBox="0 0 34 18">
        <rect x="1.5" y="1.5" width="27" height="15" rx="4" fill="#fff" stroke="#e5362b" strokeWidth="3" />
        <rect x="30" y="6" width="2.5" height="6" rx="1" fill="#e5362b" />
        <rect x="5" y="5" width="4" height="8" rx="1" fill="#e5362b" />
      </motion.svg>
    </figure>
  );
}
