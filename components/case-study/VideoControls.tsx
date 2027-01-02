"use client";

import { useEffect, useRef, useState, type RefObject } from "react";

// One set of video controls for every case study: the Figma UI Kit's tapered-ink icons, white on dark discs so they read
// over any frame. Clips play while they're on screen and pause when they scroll away. Once someone pauses one by hand it
// stays paused, and people who prefer reduced motion get no autoplay (WCAG 2.2.2).
const SPEAKER = <path d="M2.8 9.3C4.2 8.9 5.5 8.8 6.8 8.9C8.6 7.5 10.2 5.9 12 4.2C12.5 9.4 12.5 14.6 12 19.8C10.2 18.1 8.6 16.5 6.8 15.1C5.5 15.2 4.2 15.1 2.8 14.7C2.5 12.9 2.5 11.1 2.8 9.3Z" />;
const ICON = {
  play: <path fillRule="evenodd" d="M6 3C12 5.66667 17 8.66667 21 12C17 15.3333 12 18.3333 6 21C5 15.6667 5 9.66667 6 3ZM7.5 6V18C11.1667 16 14.6667 14 18 12L7.5 6Z" />,
  pause: <path d="M6.7 4C7.8 3.7 8.9 3.7 9.9 4.1C9.3 9.4 9.4 14.7 10 19.9C8.9 20.3 7.8 20.3 6.8 19.9C6.2 14.6 6.2 9.3 6.7 4ZM14.2 4.1C15.2 3.7 16.3 3.7 17.3 4C17.8 9.3 17.8 14.6 17.2 19.9C16.2 20.3 15.1 20.3 14 19.9C14.6 14.7 14.7 9.4 14.2 4.1Z" />,
  expand: [0, 180].map((a) => (
    <path key={a} transform={`rotate(${a} 12 12)`} d="M13 3.2C15.6 2.7 18.2 2.6 20.5 2.8C21 2.8 21.3 3.1 21.3 3.6C21.3 6.2 21 8.7 20.5 11.1C19.4 9 19 6.9 19.2 4.9C17 4.9 15 4.3 13 3.2ZM12.9 10.1C14.7 7.9 16.9 5.7 19.5 3.3L20.8 4.7C18.5 7.3 16.2 9.4 13.8 11.1Z" />
  )),
  soundOn: (
    <>
      {SPEAKER}
      <path d="M14.8 8.2C17.4 10 17.5 14 14.9 15.9C16.1 13.4 16.1 10.7 14.8 8.2ZM17.4 5C22.3 8.6 22.4 15.3 17.5 19C20.6 14.6 20.6 9.5 17.4 5Z" />
    </>
  ),
  soundOff: (
    <>
      {SPEAKER}
      <path d="M15.2 8.7C17.5 10.5 19.6 12.6 21.6 15L20.6 16C18.6 13.8 16.7 11.5 15.2 8.7ZM21.6 9C19.8 11.7 17.8 13.9 15.4 15.9L14.6 14.9C16.7 12.5 18.9 10.6 21.6 9Z" />
    </>
  ),
};

export function ControlButton({ icon, label, onClick, pressed, small = false }: { icon: keyof typeof ICON; label: string; onClick: () => void; pressed?: boolean; small?: boolean }) {
  const px = small ? 18 : 22;
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      aria-pressed={pressed}
      className={`pointer-events-auto flex cursor-pointer items-center justify-center rounded-full bg-[#1e1e1e]/80 text-white transition-colors hover:bg-[#1e1e1e] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0071bc] ${small ? "size-9" : "size-11"}`}
    >
      <svg width={px} height={px} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
        {ICON[icon]}
      </svg>
    </button>
  );
}

/** Plays `ref` while it's on screen and hands back what the buttons need. Spread `bind` on the video. */
export function useVideo(ref: RefObject<HTMLVideoElement | null>, threshold = 0.5) {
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
      { threshold },
    );
    io.observe(v);
    return () => io.disconnect();
  }, [ref, threshold]);

  const play = () => {
    userPaused.current = false;
    ref.current?.play().catch(() => {});
  };
  const toggle = () => {
    const v = ref.current;
    if (!v) return;
    if (v.paused) return play();
    userPaused.current = true;
    v.pause();
  };
  const expand = () => {
    const v = ref.current as (HTMLVideoElement & { webkitEnterFullscreen?: () => void }) | null;
    if (!v) return;
    if (v.requestFullscreen) v.requestFullscreen().catch(() => {});
    else v.webkitEnterFullscreen?.(); // iOS Safari
    if (v.paused) play();
  };
  return { playing, play, toggle, expand, bind: { onPlay: () => setPlaying(true), onPause: () => setPlaying(false) } };
}

/** Full screen always shows the whole frame, whatever crop or rounding the page gives the clip. */
export const wholeFrame = "[&:fullscreen]:!rounded-none [&:fullscreen]:!object-contain";

export function PlaybackButtons({ video, label, small }: { video: Pick<ReturnType<typeof useVideo>, "playing" | "toggle" | "expand">; label: string; small?: boolean }) {
  return (
    <>
      <ControlButton small={small} icon={video.playing ? "pause" : "play"} label={`${video.playing ? "Pause" : "Play"} ${label}`} onClick={video.toggle} />
      <ControlButton small={small} icon="expand" label={`Watch ${label} full screen`} onClick={video.expand} />
    </>
  );
}

/** A muted, looping clip in the page with pause and expand in its bottom right corner. `className` sizes and rounds the box.
 *  `inCard` puts the buttons in the corner of the (relative) card around the clip, so they don't cover a small screen. */
export default function ClipVideo({ src, poster, label, className = "", videoClassName = "object-cover", small = false, corner = small ? "bottom-2 right-2 gap-1.5" : "bottom-3 right-3 gap-2", inCard = false }: { src: string; poster?: string; label?: string; className?: string; videoClassName?: string; small?: boolean; corner?: string; inCard?: boolean }) {
  const ref = useRef<HTMLVideoElement>(null);
  const video = useVideo(ref, 0.35);
  return (
    <div className={`${inCard ? "" : "relative"} ${className}`}>
      <video ref={ref} src={src} poster={poster} muted loop playsInline preload="metadata" aria-label={label} {...video.bind} className={`block h-full w-full rounded-[inherit] ${videoClassName} ${wholeFrame}`} />
      <div className={`absolute z-10 flex ${corner}`}>
        <PlaybackButtons video={video} label="video" small={small} />
      </div>
    </div>
  );
}
