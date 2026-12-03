"use client";

import Image from "next/image";
import { useState, type CSSProperties } from "react";
import { motion } from "motion/react";

const photos = [
  { src: "/images/home/hero/polaroid-nyc.jpg", caption: "Based in NYC", y: 95, x: -15, rotate: -2.85, top: 6 },
  { src: "/images/home/hero/polaroid-pratt.jpg", caption: "MSHCI'27 @Pratt", y: 110, x: 35, rotate: 3, top: 4 },
];

// The camera picture. Clicking ejects up to two photos from behind it.
// Everything inside is sized in em, so the caller scales the whole camera (and its photos) by setting font-size.
export default function Camera({ className = "", style }: { className?: string; style?: CSSProperties }) {
  const [ejected, setEjected] = useState(0);
  return (
    <button
      type="button"
      aria-label="Eject a photo"
      style={style}
      onClick={() => setEjected((n) => Math.min(n + 1, photos.length))}
      className={`${className} h-[112em] w-[165em] -rotate-[11deg] cursor-pointer`}
    >
      {photos.map((p, i) => (
        <motion.div
          key={p.caption}
          className="absolute left-[30em] top-[0em] h-[142em] w-[105em] rounded-[4em] bg-white shadow-[0_8px_30px_rgba(0,0,0,0.05)]"
          style={{ zIndex: i }}
          initial={false}
          // Like a real instant camera (Harshita's reference recording): the print shoots out of the slot fast,
          // fading in as it clears the body, overshoots a touch with a little extra tilt, then settles.
          animate={
            ejected > i
              ? { x: ["0em", `${p.x * 1.1}em`, `${p.x}em`], y: ["0em", `${p.y * 1.07}em`, `${p.y}em`], rotate: [0, p.rotate * 1.35, p.rotate], opacity: [0.25, 1, 1] }
              : { x: "0em", y: "0em", rotate: 0, opacity: 0 }
          }
          transition={{ duration: 0.75, times: [0, 0.42, 1], ease: ["easeOut", "easeInOut"] }}
        >
          <div className="absolute left-[6em] top-[6em] h-[108em] w-[89em] rounded-[2em] bg-cover bg-center" style={{ backgroundImage: `url(${p.src})` }} />
          <p className="absolute inset-x-0 top-[14.75em] text-center font-body text-[8em] leading-[1.25] text-[#333]">{p.caption}</p>
        </motion.div>
      ))}
      <Image src="/images/home/hero/camera.png" alt="" width={546} height={370} priority draggable={false} className="absolute inset-0 z-10 h-full w-full drop-shadow-[0_4px_4px_rgba(0,0,0,0.25)]" />
    </button>
  );
}
