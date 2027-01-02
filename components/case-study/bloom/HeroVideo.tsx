"use client";

import { useRef, useState } from "react";
import { ControlButton, PlaybackButtons, useVideo, wholeFrame } from "../VideoControls";

// A case study's film, filling its (relative) box. It starts muted when at least half of it scrolls into view. Pause/play and
// full-screen controls sit in the corner; sound is enabled only for Bloom.
// `bleed` is for films that run the full width of the window: the controls line up with the site menu instead of the edge.
export default function HeroVideo({ src, poster, label = "Bloom concept film", allowAudio = false, bleed = false, videoClassName = "" }: { src: string; poster?: string; label?: string; allowAudio?: boolean; bleed?: boolean; videoClassName?: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const video = useVideo(ref);
  const [muted, setMuted] = useState(true);

  const toggleSound = () => {
    const v = ref.current;
    if (!v) return;
    v.muted = !v.muted;
    setMuted(v.muted);
    if (!v.muted && v.paused) video.play();
  };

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
        {...video.bind}
        className={`absolute inset-0 h-full w-full object-cover ${videoClassName} ${wholeFrame}`}
      />
      <div className={bleed ? "home-page pointer-events-none absolute inset-x-0 bottom-3 z-10 flex justify-end gap-2 md:bottom-6" : "absolute bottom-3 right-3 z-10 flex gap-2 md:bottom-5 md:right-5"}>
        {allowAudio && <ControlButton icon={muted ? "soundOff" : "soundOn"} label={muted ? "Turn sound on" : "Turn sound off"} pressed={!muted} onClick={toggleSound} />}
        <PlaybackButtons video={video} label="video" />
      </div>
    </>
  );
}
