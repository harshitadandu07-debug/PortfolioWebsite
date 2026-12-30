"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";

// "I love entering my card details…" as a full-screen beat: the panel pins to the viewport while you scroll
// through it (a quarter screen of scroll, so one scroll gets past it), the quote grows slightly and "said no one ever" writes in underneath.
// Below 1024px it doesn't pin or fill the screen: it is an ordinary block, and the lines play as it scrolls into view.
// With reduced motion it is simply a full-height panel with both lines shown.
export default function QuoteMoment() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const pinned = useScroll({ target: ref, offset: ["start start", "end end"] }).scrollYProgress;
  const passing = useScroll({ target: ref, offset: ["start end", "end center"] }).scrollYProgress;
  const scrollYProgress = useTransform([pinned, passing], ([a, b]: number[]) => (typeof window !== "undefined" && window.innerWidth < 1024 ? b : a));
  const scale = useTransform(scrollYProgress, [0, 0.6], [0.9, 1]);
  const aside = useTransform(scrollYProgress, [0.35, 0.65], [0, 1]);
  const clip = useTransform(aside, (v) => `inset(0 ${100 - v * 100}% 0 0)`);
  return (
    <div ref={ref} className={reduce ? "" : "lg:h-[125svh]"}>
      <div className={`${reduce ? "" : "lg:sticky lg:top-0"} flex flex-col lg:h-[100svh] items-center justify-center gap-[18px] overflow-hidden px-5 text-center`}>
        <motion.p
          className="type-h1 text-[#324cd5]"
          style={reduce ? undefined : { scale }}
        >
          “I love entering my card details for a free trial.”
        </motion.p>
        <motion.p
          className="type-hand text-[#adadad]"
          style={reduce ? undefined : { opacity: aside, clipPath: clip }}
        >
          said no one ever
        </motion.p>
      </div>
    </div>
  );
}
