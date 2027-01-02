"use client";

import Image from "next/image";
import { useRef, useState, type PointerEvent } from "react";

export default function AboutPortrait({ src }: { src: string }) {
  const [loaded, setLoaded] = useState(false);
  const surface = useRef<HTMLDivElement>(null);

  function moveLight(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType !== "mouse" || !surface.current ||
        window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    // Measure the stationary wrapper, not the tilted print, to avoid jitter.
    const bounds = event.currentTarget.getBoundingClientRect();
    const x = Math.max(0, Math.min(1, (event.clientX - bounds.left) / bounds.width));
    const y = Math.max(0, Math.min(1, (event.clientY - bounds.top) / bounds.height));
    const print = surface.current;
    print.style.setProperty("--print-rx", `${(0.5 - y) * 7}deg`);
    print.style.setProperty("--print-ry", `${(x - 0.5) * 7}deg`);
    print.style.setProperty("--print-light-x", `${x * 100}%`);
    print.style.setProperty("--print-light-y", `${y * 100}%`);
    print.dataset.reflecting = "true";
  }

  function resetLight() {
    const print = surface.current;
    if (!print) return;
    print.style.setProperty("--print-rx", "0deg");
    print.style.setProperty("--print-ry", "0deg");
    delete print.dataset.reflecting;
  }

  return (
    <div className="about-portrait-print" onPointerMove={moveLight} onPointerLeave={resetLight} onPointerCancel={resetLight}>
      <div ref={surface} className="about-portrait-image" data-developed={loaded}>
        <Image
          src={src}
          fill
          preload
          sizes="395px"
          alt="Harshita standing in front of the New York City skyline at night"
          onLoad={() => setLoaded(true)}
        />
        <div className="about-portrait-gloss" aria-hidden="true" />
      </div>
    </div>
  );
}
