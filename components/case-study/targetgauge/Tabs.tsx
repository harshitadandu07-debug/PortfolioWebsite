"use client";

import { useId, useRef, useState, type KeyboardEvent, type ReactNode } from "react";

// "Final Designs / Iteration 2 / Iteration 1" switch above a decision's figure (Figma: Case study tabs, 829:5244).
export default function Tabs({ label, tabs }: { label: string; tabs: { name: string; content: ReactNode }[] }) {
  const [active, setActive] = useState(0);
  const id = useId();
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);
  const onKey = (e: KeyboardEvent) => {
    const step = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!step) return;
    e.preventDefault();
    const next = (active + step + tabs.length) % tabs.length;
    setActive(next);
    buttons.current[next]?.focus();
  };
  return (
    <div>
      <div className="flex justify-center">
        <div role="tablist" aria-label={label} onKeyDown={onKey} className="flex gap-1 rounded-full border border-black/15 bg-white p-1">
          {tabs.map((t, i) => (
            <button
              key={t.name}
              ref={(el) => { buttons.current[i] = el; }}
              type="button"
              role="tab"
              id={`${id}-tab-${i}`}
              aria-selected={i === active}
              aria-controls={`${id}-panel`}
              tabIndex={i === active ? 0 : -1}
              onClick={() => setActive(i)}
              className={`h-10 cursor-pointer whitespace-nowrap rounded-full px-3 text-[14px] transition-colors sm:px-5 sm:text-[16px] ${i === active ? "bg-[#0071bc] font-semibold text-white" : "text-[#3d3d3d] hover:bg-[#0071bc]/[0.08]"}`}
            >
              {t.name}
            </button>
          ))}
        </div>
      </div>
      <div role="tabpanel" id={`${id}-panel`} aria-labelledby={`${id}-tab-${active}`} className="mt-4">
        {tabs[active].content}
      </div>
    </div>
  );
}
