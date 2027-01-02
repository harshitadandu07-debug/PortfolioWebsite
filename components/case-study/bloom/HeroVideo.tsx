"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

// The Bloom concept film, shown under the TL;DR (also the hero film of the Story case studies). It starts muted when at least half of it scrolls into view and
// pauses when it scrolls away. People who prefer reduced motion get no autoplay, and once someone pauses it by hand
// it stays paused. Pause/play and full-screen controls sit in the corner; sound is enabled only for Bloom.
// `ink` swaps the controls for the Figma UI Kit's tapered-ink icons, white on dark discs so they read over any frame, lines
// them up with the site menu, and crops the film from the top when its box is shallower than the film.
const INK = {
  play: <path fillRule="evenodd" d="M6 3C12 5.66667 17 8.66667 21 12C17 15.3333 12 18.3333 6 21C5 15.6667 5 9.66667 6 3ZM7.5 6V18C11.1667 16 14.6667 14 18 12L7.5 6Z" />,
  pause: <path d="M6.7 4C7.8 3.7 8.9 3.7 9.9 4.1C9.3 9.4 9.4 14.7 10 19.9C8.9 20.3 7.8 20.3 6.8 19.9C6.2 14.6 6.2 9.3 6.7 4ZM14.2 4.1C15.2 3.7 16.3 3.7 17.3 4C17.8 9.3 17.8 14.6 17.2 19.9C16.2 20.3 15.1 20.3 14 19.9C14.6 14.7 14.7 9.4 14.2 4.1Z" />,
  expand: [0, 180].map((a) => (
    <path key={a} transform={`rotate(${a} 12 12)`} d="M13 3.2C15.6 2.7 18.2 2.6 20.5 2.8C21 2.8 21.3 3.1 21.3 3.6C21.3 6.2 21 8.7 20.5 11.1C19.4 9 19 6.9 19.2 4.9C17 4.9 15 4.3 13 3.2ZM12.9 10.1C14.7 7.9 16.9 5.7 19.5 3.3L20.8 4.7C18.5 7.3 16.2 9.4 13.8 11.1Z" />
  )),
};

export default function HeroVideo({ src, poster, label = "Bloom concept film", allowAudio = false, ink = false }: { src: string; poster?: string; label?: string; allowAudio?: boolean; ink?: boolean }) {
  const ref = useRef<HTMLVideoElement>(null);
  const userPaused = useRef(false);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);

  useEffect(() => {
    const v = ref.current;
    if (!v || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !userPaused.current) v.play().catch(() => {});
        else if (!entry.isIntersecting && !v.paused) v.pause();
      },
      { threshold: 0.5 },
    );
    io.observe(v);
    return () => io.disconnect();
  }, []);

  const togglePlay = () => {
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

  const toggleSound = () => {
    if (!allowAudio) return;
    const v = ref.current;
    if (!v) return;
    v.muted = !v.muted;
    setMuted(v.muted);
    if (!v.muted && v.paused) {
      userPaused.current = false;
      v.play().catch(() => {});
    }
  };

  const fullscreen = () => {
    const v = ref.current as (HTMLVideoElement & { webkitEnterFullscreen?: () => void }) | null;
    if (!v) return;
    if (v.requestFullscreen) v.requestFullscreen().catch(() => {});
    else v.webkitEnterFullscreen?.(); // iOS Safari
    if (v.paused) {
      userPaused.current = false;
      v.play().catch(() => {});
    }
  };

  const inkIcon = (d: ReactNode) => <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden>{d}</svg>;
  const btn = ink
    ? "pointer-events-auto flex size-11 cursor-pointer items-center justify-center rounded-full bg-[#1e1e1e]/80 text-white transition-colors hover:bg-[#1e1e1e] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0071bc]"
    : "flex size-11 cursor-pointer items-center justify-center rounded-full bg-white/85 text-black shadow-[0_4px_14px_rgba(0,0,0,0.2)] backdrop-blur transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white";

  return (
    <>
      <video
        ref={ref}
        src={src}
        poster={poster}
        muted={!allowAudio || muted}
        onVolumeChange={(event) => { if (!allowAudio && !event.currentTarget.muted) event.currentTarget.muted = true; }}
        loop
        playsInline
        preload="metadata"
        aria-label={label}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        className={`absolute inset-0 h-full w-full object-cover ${ink ? "object-bottom [&:fullscreen]:!object-contain" : ""}`}
      />
      <div className={ink ? "home-page pointer-events-none absolute inset-x-0 bottom-3 z-10 flex justify-end gap-2 md:bottom-6" : "absolute bottom-4 right-4 z-10 flex gap-2 md:bottom-5 md:right-5"}>
        {allowAudio && <button type="button" onClick={toggleSound} aria-label={muted ? "Turn sound on" : "Turn sound off"} aria-pressed={!muted} className={btn}>
          {muted ? (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
              <path d="M11 5 6 9H3v6h3l5 4V5z" fill="currentColor" />
              <path d="m16 9 5 6M21 9l-5 6" />
            </svg>
          ) : (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
              <path d="M11 5 6 9H3v6h3l5 4V5z" fill="currentColor" />
              <path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13" />
            </svg>
          )}
        </button>}
        <button type="button" onClick={togglePlay} aria-label={playing ? "Pause video" : "Play video"} className={btn}>
          {ink ? inkIcon(playing ? INK.pause : INK.play) : playing ? (
            <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden>
              <rect x="3.5" y="2.5" width="3" height="11" rx="1" />
              <rect x="9.5" y="2.5" width="3" height="11" rx="1" />
            </svg>
          ) : (
            <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden>
              <path d="M4.5 2.8v10.4a.8.8 0 0 0 1.2.7l8.3-5.2a.8.8 0 0 0 0-1.4L5.7 2.1a.8.8 0 0 0-1.2.7z" />
            </svg>
          )}
        </button>
        <button type="button" onClick={fullscreen} aria-label="Watch full screen" className={btn}>
          {ink ? inkIcon(INK.expand) : <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
            <path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" />
          </svg>}
        </button>
      </div>
    </>
  );
}
