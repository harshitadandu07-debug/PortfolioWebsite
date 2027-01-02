"use client";

import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "motion/react";
import ClipVideo from "../VideoControls";
import { note, surface } from "./tokens";

// Experiment 4, as in Harshita's Figma frame: After only. One progress bar (her Figma "Step Indicator") that steps
// 1 → 2 → 3 like the prototype, over the product-education screen, with the two changes noted under it.

const STEPS = ["Create Parent Account", "Choose Plan", "Order Summary"];
const BLUE = "#0a84ff";
const LOOP_MS = 4000; // 1 → 2 → 3 over four seconds, then again

const notes = [
  { title: "Progress bar", text: "Showing all three steps throughout signup so parents know where they are and what’s left." },
  { title: "Product education", text: "Introducing Doodle’s learning experience before signup so parents understand its value before committing." },
];

function useStep(run: boolean) {
  const [at, setAt] = useState(0);
  useEffect(() => {
    if (!run) return;
    const id = setInterval(() => setAt((a) => (a + 1) % STEPS.length), LOOP_MS / STEPS.length);
    return () => clearInterval(id);
  }, [run]);
  return at;
}

function Stepper({ at }: { at: number }) {
  return (
    <div className="relative grid w-full grid-cols-3" role="img" aria-label={`Progress bar on step ${at + 1} of 3`}>
      {[0, 1].map((i) => (
        <span key={i} className="absolute top-[13px] h-[3px] bg-[#dcdcdc]" style={{ left: `${(i * 2 + 1) * (100 / 6)}%`, width: `${100 / 3}%` }}>
          <span className="block h-full origin-left transition-transform duration-500 ease-out" style={{ background: BLUE, transform: `scaleX(${i < at ? 1 : 0})` }} />
        </span>
      ))}
      {STEPS.map((label, i) => (
        <div key={label} className="relative flex flex-col items-center">
          <span
            className="flex h-[29px] w-[29px] items-center justify-center rounded-full font-body text-[14px] font-bold transition-colors duration-500"
            style={i <= at ? { background: BLUE, color: "white" } : { background: "white", color: "#9a9a9a", boxShadow: "inset 0 0 0 2px #dcdcdc" }}
          >
            {i + 1}
          </span>
          <span className={`mt-2 text-center font-body text-[12px] md:text-[11px] font-bold leading-[1.25] transition-colors duration-500 ${i <= at ? "text-[#2b2b2b]" : "text-[#9a9a9a]"}`}>{label}</span>
        </div>
      ))}
    </div>
  );
}

export default function StepperCompare() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { amount: 0.4 });
  const reduce = useReducedMotion();
  const at = useStep(inView && !reduce);
  return (
    <figure ref={ref} aria-label="A three-step progress bar on every signup page, shown with the product education screen" className={`${surface.panel} px-6 py-10 md:px-14 md:py-14`}>
      <div className="mx-auto grid max-w-[760px] items-center gap-10 md:grid-cols-[240px_minmax(0,1fr)] md:gap-16">
        <div className="mx-auto w-[220px] md:w-[240px]">
          <ClipVideo
            small
            src="/videos/case-studies/doodlelearning/product-education.mp4"
            poster="/images/case-studies/doodlelearning/prototype/product-education.png"
            label="Product education screen recording"
            className="w-full rounded-[16px]"
            corner="bottom-2 right-2 gap-1.5 md:bottom-0 md:left-full md:right-auto md:ml-3 md:flex-col"
          />
        </div>
        <div>
          <div className="max-w-[320px]">
            <Stepper at={reduce ? 2 : at} />
          </div>
          <div className="mt-10 space-y-6">
            {notes.map((n) => (
              <p key={n.title} className={`${note.text} ${surface.green} max-w-[360px]`}>
                <b className={note.mark}>{n.title}</b>
                <br />
                <span className="mt-1 inline-block">{n.text}</span>
              </p>
            ))}
          </div>
        </div>
      </div>
    </figure>
  );
}
