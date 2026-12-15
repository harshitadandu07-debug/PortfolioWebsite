"use client";

import { useEffect, useRef, type VideoHTMLAttributes } from "react";

// A muted, looping clip that reliably autoplays. React sets `muted` only as a property, never as the attribute, so a
// video inserted after load (e.g. when a filter is tapped) can be refused autoplay, notably by Safari. This sets
// both, then plays while the clip is on screen and pauses it when it scrolls away.
export default function AutoVideo(props: VideoHTMLAttributes<HTMLVideoElement>) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    v.muted = true;
    v.setAttribute("muted", "");
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) v.play().catch(() => {});
      else v.pause();
    });
    io.observe(v);
    return () => io.disconnect();
  }, []);
  return <video ref={ref} muted loop playsInline autoPlay preload="metadata" {...props} />;
}
