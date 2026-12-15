"use client";

import { useRef, useState, type ReactNode } from "react";

// Wraps a project card that isn't ready yet. It isn't a link; while the pointer is over it, a "Coming soon" pill
// follows the pointer in place of the cursor. On touch screens (no hover) the pill sits in the card's top corner.
export default function ComingSoon({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState<{ x: number; y: number } | null>(null);

  const move = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    const r = ref.current!.getBoundingClientRect();
    setPos({ x: e.clientX - r.left, y: e.clientY - r.top });
  };

  const pill = "pointer-events-none z-20 whitespace-nowrap rounded-full bg-black px-[14px] py-[6px] font-body text-[14px] font-medium leading-none text-white shadow-[0_6px_20px_rgba(0,0,0,0.25)]";

  return (
    <div
      ref={ref}
      aria-disabled="true"
      onPointerMove={move}
      onPointerLeave={() => setPos(null)}
      className={`relative [@media(hover:hover)]:cursor-none ${className}`}
    >
      {children}
      <span className="sr-only">Coming soon</span>
      {pos && (
        <span aria-hidden className={`absolute ${pill}`} style={{ left: pos.x, top: pos.y, transform: "translate(-50%, -50%)" }}>
          Coming soon
        </span>
      )}
      <span aria-hidden className={`absolute right-3 top-3 [@media(hover:hover)]:hidden ${pill}`}>
        Coming soon
      </span>
    </div>
  );
}
