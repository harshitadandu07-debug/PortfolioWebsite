"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";

// "I love entering my card details…" as a full-screen beat: the panel pins to the viewport while you scroll
// through it, the quote grows to fill the screen and "said no one ever" writes in underneath.
// With reduced motion it is simply a full-height panel with both lines shown.
export default function QuoteMoment({ scriptClass }: { scriptClass: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const scale = useTransform(scrollYProgress, [0, 0.6], [0.72, 1]);
  const aside = useTransform(scrollYProgress, [0.35, 0.65], [0, 1]);
  const clip = useTransform(aside, (v) => `inset(0 ${100 - v * 100}% 0 0)`);
  return (
    <div ref={ref} className={reduce ? "" : "h-[180svh]"}>
      <div className={`${reduce ? "" : "sticky top-0"} flex h-[100svh] flex-col items-center justify-center gap-[2vw] overflow-hidden px-5 text-center`}>
        <motion.p
          className="font-body text-[clamp(28px,5.6vw,96px)] font-bold leading-[1.1] tracking-[-0.02em] text-[#324cd5]"
          style={reduce ? undefined : { scale }}
        >
          “I love entering my card details for a free trial.”
        </motion.p>
        <motion.p
          className={`${scriptClass} text-[clamp(30px,5vw,84px)] leading-none tracking-[-0.8px] text-[#adadad]`}
          style={reduce ? undefined : { opacity: aside, clipPath: clip }}
        >
          said no one ever
        </motion.p>
      </div>
    </div>
  );
}
