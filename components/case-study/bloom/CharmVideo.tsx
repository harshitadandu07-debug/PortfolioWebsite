"use client";

import { useEffect, useRef, useState } from "react";

// One of the round before/after screen recordings from Harshita's Bloom deck ("Key Iterations" slides).
// Plays muted on a loop while it's on screen, pauses when it scrolls away, and never autoplays for people who
// prefer reduced motion. A small pause/play button keeps it under the viewer's control (WCAG 2.2.2).
export default function CharmVideo({ src, label }: { src: string; label: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const userPaused = useRef(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const v = ref.current;
    if (!v || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !userPaused.current) v.play().catch(() => {});
        else if (!entry.isIntersecting && !v.paused) v.pause();
      },
      { threshold: 0.4 },
    );
    io.observe(v);
    return () => io.disconnect();
  }, []);

  const toggle = () => {
    const v = ref.current;
    if (!v) return;
    if (v.paused) {
      userPaused.current = false;
      v.play().catch(() => {});
    } else {
      userPaused.current = true;
      v.pause();
    }
  };

  return (
    <div className="relative size-[260px] shrink-0 md:size-[300px]">
      <video
        ref={ref}
        src={src}
        muted
        loop
        playsInline
        preload="metadata"
        aria-label={`${label} screen recording`}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        className="size-full rounded-full object-cover"
      />
      <button
        type="button"
        onClick={toggle}
        aria-label={playing ? `Pause ${label.toLowerCase()} recording` : `Play ${label.toLowerCase()} recording`}
        className="absolute bottom-2 right-2 flex size-9 items-center justify-center rounded-full bg-white/90 text-[#1e1e1e] shadow-[0_2px_8px_rgba(0,0,0,0.2)] transition hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3a60fe]"
      >
        {playing ? (
          <svg aria-hidden width="12" height="12" viewBox="0 0 12 12" fill="currentColor">
            <rect x="2" y="1.5" width="3" height="9" rx="0.8" />
            <rect x="7" y="1.5" width="3" height="9" rx="0.8" />
          </svg>
        ) : (
          <svg aria-hidden width="12" height="12" viewBox="0 0 12 12" fill="currentColor">
            <path d="M3 1.8v8.4a.6.6 0 0 0 .9.5l7-4.2a.6.6 0 0 0 0-1L3.9 1.3a.6.6 0 0 0-.9.5Z" />
          </svg>
        )}
      </button>
    </div>
  );
}
