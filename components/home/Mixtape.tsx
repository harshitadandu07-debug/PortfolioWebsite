"use client";

import Image from "next/image";
import type { CSSProperties } from "react";
import { useMusic } from "../layout/MusicPlayer";

export default function Mixtape({ style }: { style: CSSProperties }) {
  const { toggle, playing } = useMusic();
  return (
    <button
      type="button"
      aria-label={playing ? "Pause Daydreaming" : "Play Daydreaming"}
      onClick={toggle}
      style={style}
      className="peer/tape absolute rotate-[6.5deg] cursor-pointer drop-shadow-[0_4px_4px_rgba(0,0,0,0.25)] transition-transform duration-300 ease-out hover:rotate-[0.5deg] focus-visible:rotate-[0.5deg] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
    >
      <Image src="/images/home/hero/mixtape.png" alt="" width={432} height={324} className="w-full h-auto" draggable={false} />
    </button>
  );
}
