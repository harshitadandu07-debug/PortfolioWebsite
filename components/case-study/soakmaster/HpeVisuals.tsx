"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import Fit from "@/components/ui/Fit";
import type { Img } from "@/content/case-studies/story-types";
import Marked from "../doodlelearning/Marked";
import { note, surface, space, type } from "../doodlelearning/tokens";

const MEDIA = "/images/case-studies/soakmaster/sections";

export function HpeHero({ image }: { image: Img }) {
  const reduce = useReducedMotion();
  return (
    <div className="absolute inset-0">
      <motion.div
        initial={reduce ? false : { y: 160, opacity: 0.65 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: reduce ? 0 : 1.55, ease: [0.22, 1, 0.36, 1] }}
        className="absolute left-1/2 top-[19.7%] w-[min(752px,80%)] -translate-x-1/2 md:w-[57.23%]"
      >
        <Image src={image.src} alt={image.alt ?? ""} width={image.w} height={image.h} sizes="(min-width: 768px) 57.23vw, 80vw" priority className="h-auto w-full rounded-[16px] md:rounded-[24px]" />
      </motion.div>
    </div>
  );
}

const ease = [0.22, 1, 0.36, 1] as const;
const particles = Array.from({ length: 18 }, (_, i) => {
  const theta = i * Math.PI * 2 / 18;
  return { x: Math.cos(theta) * (48 + (i % 4) * 18), y: Math.sin(theta) * (36 + (i % 3) * 16), size: 3 + (i % 4) };
});

// The two actual legacy windows merge into the actual dashboard, then remain
// settled so readers have time to see the result.
export function MissionMerge({ items, caption }: { items: Img[]; caption?: string }) {
  const reduce = useReducedMotion();
  return (
    <figure className={space.media}>
      <div className="surface-gray overflow-hidden px-4 py-8 md:px-10 md:py-10">
        <motion.div className="relative mx-auto aspect-[440/230] w-full max-w-[440px]" initial="before" whileInView="after" viewport={{ amount: 0.55, once: true }}>
          {items.slice(0, 2).map((image, i) => (
            <motion.div key={image.src} className="absolute top-[7%] w-[59%] overflow-hidden rounded-[5px] shadow-md" style={{ left: i ? "41%" : "0%" }}
              variants={{ before: { opacity: reduce ? 0 : 1, x: 0, scale: 1 }, after: reduce ? { opacity: 0 } : { x: [0, i ? "-34%" : "34%"], scale: [1, 0.72], filter: ["blur(0px)", "blur(3px)"], opacity: [1, 0] } }}
              transition={{ duration: reduce ? 0 : 0.95, delay: reduce ? 0 : 0.5, ease }}>
              <Image src={image.src} alt={i ? "Command-line test setup" : "Raw test log"} width={image.w} height={image.h} sizes="260px" className="w-full" />
            </motion.div>
          ))}
          {!reduce && particles.map((p, i) => (
            <motion.span key={i} aria-hidden className="pointer-events-none absolute left-1/2 top-1/2 rounded-full bg-[#3a60fe]/70"
              style={{ width: p.size, height: p.size }}
              variants={{ before: { opacity: 0, x: 0, y: 0, scale: 0 }, after: { opacity: [0, 0.85, 0], x: [0, p.x], y: [0, p.y], scale: [0.2, 1, 0] } }}
              transition={{ delay: 1.15, duration: 0.65, ease: "easeOut" }} />
          ))}
          {items[2] && <motion.div className="absolute left-[5%] top-1/2 w-[90%] -translate-y-1/2 overflow-hidden rounded-[8px] bg-white shadow-[0_6px_20px_#00000020]"
            variants={{ before: { opacity: reduce ? 1 : 0, scale: reduce ? 1 : 0.8 }, after: { opacity: 1, scale: 1 } }}
            transition={{ delay: reduce ? 0 : 1.15, duration: reduce ? 0 : 0.75, ease }}>
            <Image src={items[2].src} alt="Unified SoakMaster dashboard" width={items[2].w} height={items[2].h} sizes="400px" className="h-auto w-full" />
          </motion.div>}
        </motion.div>
      </div>
      {caption && <figcaption className={`${type.caption} ${space.caption} text-center`}>{caption}</figcaption>}
    </figure>
  );
}

// The research windows emerge from a black folder, then fan out in the
// arrangement of Harshita's reference. The original photo exports are retained.
export function ResearchFolder({ items }: { items: Img[] }) {
  const reduce = useReducedMotion();
  const positions = [
    { left: "11%", top: "16.7%", rotate: -10, x: "70%", y: "110%" },
    { left: "34%", top: "16.7%", rotate: 0, x: "0%", y: "110%" },
    { left: "55%", top: "24%", rotate: 10, x: "-65%", y: "92%" },
  ];
  const alts = ["Visiting the lab", "Understanding the workflows", "Soak testing with QA engineers"];
  return (
    <figure id="cs-research-gallery" className={`${space.media} scroll-mt-[72px]`}>
      <motion.div className="surface-gray relative isolate mx-auto aspect-[1368/886] w-full overflow-hidden [perspective:1000px]"
        initial={reduce ? "open" : "closed"} whileInView="open" viewport={{ amount: 0.45, once: false }}>
        {/* The back of the folder stays in place while the front flap opens. */}
        <motion.div aria-hidden
          className="absolute left-[30.5%] top-[47%] z-0 h-[40%] w-[39.5%] overflow-hidden rounded-[5%_5%_9%_9%/10%_10%_17%_17%] border border-black/30"
          variants={{ closed: { scaleY: 0.78, rotateX: 0 }, open: { scaleY: 1, rotateX: 7 } }}
          style={{
            transformOrigin: "bottom center",
            background: "linear-gradient(90deg, #282828 0%, #1b1b1b 1.5%, transparent 4%, transparent 96%, #1b1b1b 98.5%, #2c2c2c 100%), linear-gradient(175deg, #333 0%, #242424 22%, #121212 60%, #090909 78%, #202020 100%)",
            boxShadow: "inset 0 1px 2px rgba(255,255,255,.18), inset 0 -8px 18px rgba(0,0,0,.45), 0 5px 14px rgba(0,0,0,.22)",
          }}
          transition={{ duration: reduce ? 0 : 0.6, ease }}>
          <div className="absolute inset-x-[2%] bottom-[7%] h-[18%] rounded-[50%] bg-black/35 blur-[8px]" />
        </motion.div>
        {items.map((image, i) => {
          const p = positions[i];
          return <motion.div key={image.src} className="absolute z-10 w-[32.5%] overflow-hidden rounded-[5%] bg-white shadow-[0_8px_25px_rgba(0,0,0,0.15)]"
            style={{ left: p.left, top: p.top }}
            variants={{
              closed: { x: reduce ? 0 : p.x, y: reduce ? 0 : p.y, opacity: reduce ? 1 : 0, scale: reduce ? 1 : 0.46, rotate: reduce ? p.rotate : 0 },
              open: { x: "0%", y: "0%", opacity: 1, scale: 1, rotate: p.rotate },
            }}
            transition={{ duration: reduce ? 0 : 0.95, delay: reduce ? 0 : 0.28 + i * 0.11, ease }}>
            <Image src={image.src} alt={alts[i]} width={image.w} height={image.h} sizes="(min-width: 1024px) 302px, 32vw" className="block h-auto w-full" />
          </motion.div>;
        })}
        <motion.div aria-hidden className="absolute left-[28.5%] top-[70%] z-20 h-[20%] w-[43.5%] rounded-[17%_17%_15%_15%/18%_18%_28%_28%] bg-gradient-to-br from-[#3e3e3e] via-[#252525] to-[#101010] shadow-[0_14px_30px_#00000055] ring-1 ring-white/10"
          style={{ transformOrigin: "50% 100%" }}
          variants={{ closed: { rotateX: 0, scaleY: 1.8 }, open: { rotateX: -9, scaleY: 1 } }}
          transition={{ duration: reduce ? 0 : 0.78, ease }} />
      </motion.div>
    </figure>
  );
}

type Callout = { text: string; mark: string; x: number; y: number; w: number; align?: "right"; path: string; end: [number,number]; direction: number };

const dashboardNotes: Callout[] = [
  { text: "Prominently place the CTA to reduce friction when starting tests", mark: "reduce friction", x: 136, y: 35, w: 240, path: "M 200 79 L 200 116", end: [200,116], direction: 90 },
  { text: "Search to locate any soak run instantly as tests scale", mark: "locate any soak run", x: 802, y: 141, w: 113, path: "M 788 181 Q 754 188 722 151", end: [722,151], direction: -135 },
  { text: "Unified log links for faster root-cause analysis", mark: "Unified log links", x: 10, y: 262, w: 112, align: "right", path: "M 132 253 Q 184 222 233 267", end: [233,267], direction: 42 },
  { text: "Status labels flag which runs need attention at a glance", mark: "need attention", x: 281, y: 484, w: 235, path: "M 350 479 L 350 435", end: [350,435], direction: -90 },
];
const chipsNotes: Callout[] = [
  { text: "Summary chips flag the key issues immediately", mark: "key issues immediately", x: 633, y: 29, w: 250, path: "M 634 64 Q 594 64 587 173", end: [587,173], direction: 112 },
  { text: "Line graphs show gradual trends, CPU or memory climbs, at a glance", mark: "gradual trends", x: 146, y: 622, w: 290, path: "M 202 615 L 202 535", end: [202,535], direction: -90 },
];

function Arrow({ c }: { c: Callout }) {
  return <g fill="none" stroke="#777" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round">
    <path d={c.path} />
    <path d="M -6 -4 L 0 0 L -6 4" transform={`translate(${c.end[0]} ${c.end[1]}) rotate(${c.direction})`} />
  </g>;
}

export function AnnotatedDashboard({ kind }: { kind: "dashboard" | "chips" }) {
  const isDashboard = kind === "dashboard";
  const notes = isDashboard ? dashboardNotes : chipsNotes;
  const img = { src: `${MEDIA}/${kind}.png`, w: 1440, h: isDashboard ? 784 : 1066 };
  const width = isDashboard ? 658 : 720;
  const top = isDashboard ? 101 : 76;
  const height = isDashboard ? 554 : 684;
  const alt = isDashboard ? "SoakMaster dashboard with run status, search, test logs and health metrics" : "Device health summary chips and CPU and memory trend graphs";
  return (
    <figure className={space.media}>
      <div className="hidden md:block">
        <Fit w={928} h={height} className="surface-gray">
          <div className="relative" style={{ width: 928, height }}>
            <Image src={img.src} alt={alt} width={img.w} height={img.h} sizes={`${width}px`} className="absolute h-auto rounded-[8px] bg-white shadow-sm" style={{ left: (928-width)/2, top, width }} />
            <svg aria-hidden className="pointer-events-none absolute inset-0" width="928" height={height} viewBox={`0 0 928 ${height}`}>
              {notes.map((c) => <Arrow key={c.mark} c={c} />)}
            </svg>
            {notes.map(c => <p key={c.mark} className={`absolute ${note.text} ${surface.green}`} style={{ left:c.x, top:c.y, width:c.w, textAlign:c.align }}><Marked text={c.text} mark={c.mark} /></p>)}
          </div>
        </Fit>
      </div>
      <div className="surface-gray p-4 md:hidden">
        <Image src={img.src} alt={alt} width={img.w} height={img.h} sizes="100vw" className="h-auto w-full rounded-[8px]" />
        <ul className="mt-5 space-y-3">
          {notes.map(c => <li key={c.mark} className={`${note.text} ${surface.green} border-l-2 border-[#c9c9c9] pl-3`}><Marked text={c.text} mark={c.mark} /></li>)}
        </ul>
      </div>
    </figure>
  );
}
