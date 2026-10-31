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
          animate={{ x: ejected > i ? `${p.x}em` : "0em", y: ejected > i ? `${p.y}em` : "0em", rotate: ejected > i ? p.rotate : 0, opacity: ejected > i ? 1 : 0 }}
          transition={{ type: "spring", stiffness: 120, damping: 18 }}
        >
          <div className="absolute left-[6em] top-[6em] h-[108em] w-[89em] rounded-[2em] bg-cover bg-center" style={{ backgroundImage: `url(${p.src})` }} />
          <p className="absolute inset-x-0 top-[14.75em] text-center font-body text-[8em] leading-[1.25] text-[#333]">{p.caption}</p>
        </motion.div>
      ))}
      <Image src="/images/home/hero/camera.png" alt="" width={546} height={370} priority draggable={false} className="absolute inset-0 z-10 h-full w-full drop-shadow-[0_4px_4px_rgba(0,0,0,0.25)]" />
    </button>
  );
}
