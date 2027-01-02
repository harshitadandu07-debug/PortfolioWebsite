"use client";

import { useLayoutEffect, useRef, type ReactNode } from "react";

// Wide annotated figures shrink until their labels can't be read on a phone. Below 640px this keeps the figure at a
// readable width and lets it be swiped sideways inside its frame; from 640px up it does nothing.
// `start="center"` opens on the middle of the figure, for a screen with labels on both sides.
export default function Swipe({ min = 680, start = "left", label, children }: { min?: number; start?: "left" | "center"; label: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const el = ref.current;
    if (el && start === "center") el.scrollLeft = (el.scrollWidth - el.clientWidth) / 2;
  }, [start]);
  return (
    <>
      <div
        ref={ref}
        role="region"
        aria-label={`${label} (scrolls sideways on small screens)`}
        className="max-sm:overflow-x-auto max-sm:overscroll-x-contain max-sm:rounded-[8px]"
      >
        <div className="max-sm:w-[var(--swipe-min)]" style={{ ["--swipe-min" as string]: `${min}px` }}>
          {children}
        </div>
      </div>
      <p aria-hidden className={`mt-2 type-body-xs text-[#6a6a6a] sm:hidden ${start === "center" ? "text-center" : "text-right"}`}>
        {start === "center" ? "← Swipe to see more →" : "Swipe to see more →"}
      </p>
    </>
  );
}
