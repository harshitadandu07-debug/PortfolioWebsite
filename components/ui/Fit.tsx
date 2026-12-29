"use client";

import { useLayoutEffect, useRef, useState, type ReactNode } from "react";

// Lays children out on a fixed design canvas (w x h) and scales that canvas down to the width it is given, so
// pixel-positioned artwork stays intact on small screens. Below `minScale` it stops shrinking and crops the sides
// evenly instead (for hero art that has to stay legible on a phone).
// `grow` lets the canvas also scale up past its design width to fill a wider column (homepage cards on the grid).
export default function Fit({ w, h, minScale = 0, grow = false, className = "", children }: { w: number; h: number; minScale?: number; grow?: boolean; className?: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(w);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const measure = () => setWidth(el.clientWidth || w);
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [w]);
  const k = Math.min(grow ? Infinity : 1, Math.max(minScale, width / w));
  const shift = Math.max(0, (w * k - width) / 2);
  return (
    <div ref={ref} className={`relative mx-auto w-full overflow-hidden ${className}`} style={{ maxWidth: grow ? undefined : w, height: h * k }}>
      <div className="fit-canvas" style={{ width: w, height: h, transform: `translateX(${-shift}px) scale(${k})`, transformOrigin: "0 0" }}>{children}</div>
    </div>
  );
}
