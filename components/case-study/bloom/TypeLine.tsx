"use client";

import { useEffect, useRef, useState } from "react";

// Types a line out with a blinking caret once it scrolls into view. The full text is laid out invisibly underneath,
// so nothing shifts while it types, and screen readers get the whole line. Reduced motion shows it straight away.
export default function TypeLine({ text, className = "" }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const [n, setN] = useState(0);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setN(text.length);
      return;
    }
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setStarted(true);
          io.disconnect();
        }
      },
      { threshold: 0.6 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [text]);

  useEffect(() => {
    if (!started || n >= text.length) return;
    const t = setTimeout(() => setN((v) => v + 1), n === 0 ? 250 : 38);
    return () => clearTimeout(t);
  }, [started, n, text.length]);

  return (
    <p ref={ref} className={`relative ${className}`}>
      <span className="invisible">{text}</span>
      <span aria-hidden className="absolute inset-0">
        {text.slice(0, n)}
        <span className="ml-[2px] inline-block h-[1.1em] w-[2px] translate-y-[0.18em] animate-[type-caret_1s_steps(1)_infinite] bg-current motion-reduce:hidden" />
      </span>
      <span className="sr-only">{text}</span>
    </p>
  );
}
