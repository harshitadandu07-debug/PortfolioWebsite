"use client";

import Image from "next/image";
import { useEffect, useState, type CSSProperties } from "react";
import { motion } from "motion/react";

// Where each print lands, in the camera's (tilted) em coordinates: on the plain background beside the camera on
// desktop, and below the mixtape on phones, never on top of the cassette player.
const photos = [
  { src: "/images/home/hero/polaroid-nyc.jpg", caption: "Based in NYC", desk: { x: 190, y: 60, rotate: 6 }, phone: { x: -125, y: 245, rotate: -2.85 } },
  { src: "/images/home/hero/polaroid-pratt.jpg", caption: "MSHCI'27 @Pratt", desk: { x: 225, y: 85, rotate: 14 }, phone: { x: -55, y: 262, rotate: 3 } },
];

function useDesktop() {
  const [desk, setDesk] = useState(true);
  useEffect(() => {
    const m = window.matchMedia("(min-width: 768px)");
    const on = () => setDesk(m.matches);
    on();
    m.addEventListener("change", on);
    return () => m.removeEventListener("change", on);
  }, []);
  return desk;
}

// The camera picture. Clicking ejects up to two photos from behind it.
// Everything inside is sized in em, so the caller scales the whole camera (and its photos) by setting font-size.
export default function Camera({ className = "", style }: { className?: string; style?: CSSProperties }) {
  const [ejected, setEjected] = useState(0);
  const desk = useDesktop();
  return (
    <button
      type="button"
      aria-label="Eject a photo"
      style={style}
      onClick={() => setEjected((n) => Math.min(n + 1, photos.length))}
      className={`${className} h-[112em] w-[165em] -rotate-[11deg] cursor-pointer`}
    >
      {photos.map((photo, i) => {
        const p = desk ? photo.desk : photo.phone;
        return (
        <motion.div
          key={photo.caption}
          className="absolute left-[30em] top-[0em] h-[142em] w-[105em] rounded-[4em] bg-white shadow-[0_8px_30px_rgba(0,0,0,0.05)]"
          style={{ zIndex: i }}
          initial={false}
          // Like a real instant camera (Harshita's reference recording): the print shoots out of the slot fast,
          // fading in as it clears the body, overshoots a touch with a little extra tilt, then settles.
          animate={
            ejected > i
              ? {
                  x: ["0em", "0em", `${p.x * 1.05}em`, `${p.x}em`],
                  y: ["0em", "80em", `${p.y * 1.04}em`, `${p.y}em`],
                  rotate: [0, 0, p.rotate * 1.3, p.rotate],
                  opacity: [0.25, 1, 1, 1],
                }
              : { x: "0em", y: "0em", rotate: 0, opacity: 0 }
          }
          transition={{ duration: 0.85, times: [0, 0.25, 0.6, 1], ease: ["easeOut", "easeOut", "easeInOut"] }}
        >
          <div className="absolute left-[6em] top-[6em] h-[108em] w-[89em] rounded-[2em] bg-cover bg-center" style={{ backgroundImage: `url(${photo.src})` }} />
          <p className="absolute inset-x-0 top-[14.75em] text-center font-body text-[8em] leading-[1.25] text-[#333]">{photo.caption}</p>
        </motion.div>
        );
      })}
      <Image src="/images/home/hero/camera.png" alt="" width={546} height={370} priority draggable={false} className="absolute inset-0 z-10 h-full w-full drop-shadow-[0_4px_4px_rgba(0,0,0,0.25)]" />
    </button>
  );
}
