"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { about, type Run } from "@/content/about";

// The live About page is laid out on a 1440-wide page. From md up every number is one of its pixels and `--u` is one
// pixel (capped at 1440 so it doesn't balloon); below md the same pieces stack in one column.
const u = (px: number) => `calc(${px} * var(--u))`;
const arrow = <span className="ml-[0.45em] text-[0.6em] align-[0.2em] text-muted">↗</span>;
const guides = "repeating-linear-gradient(90deg, transparent 0 calc(100%/13 - 1px), rgba(0,0,0,0.035) calc(100%/13 - 1px) calc(100%/13))";

function Text({ runs }: { runs: Run[] }) {
  return (
    <>
      {runs.map((r, i) => (
        <span key={i} className={`${r.b ? "font-medium" : ""} ${r.i ? "italic" : ""}`}>{r.t}</span>
      ))}
    </>
  );
}

function Name({ e, className = "", style }: { e: { place: string; href?: string }; className?: string; style?: React.CSSProperties }) {
  const inner = <>{e.place}{e.href && arrow}</>;
  return e.href ? (
    <a href={e.href} {...(e.href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})} className={className} style={style}>{inner}</a>
  ) : (
    <span className={className} style={style}>{inner}</span>
  );
}

function Polaroid({ p, style, className = "" }: { p: (typeof about.polaroids)[number]; style?: React.CSSProperties; className?: string }) {
  return (
    <figure className={`bg-white p-[13px] pb-[45px] shadow-[0_6px_18px_rgba(0,0,0,0.12)] ${className}`} style={{ rotate: `${p.rotate}deg`, ...style }}>
      <div className="relative h-full w-full">
        <Image src={p.src} alt={p.caption || ""} fill sizes="240px" className="object-cover" draggable={false} />
      </div>
      {p.caption && <figcaption className="absolute inset-x-0 bottom-[12px] text-center font-script text-[16px] text-brand">{p.caption}</figcaption>}
    </figure>
  );
}

function Rise({ children, className = "", style }: { children: React.ReactNode; className?: string; style?: React.CSSProperties }) {
  const reduced = useReducedMotion();
  return (
    <motion.div className={className} style={style} initial={reduced ? false : { opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "0px 0px -10% 0px" }} transition={{ duration: 0.7, ease: [0.2, 0.7, 0.2, 1] }}>
      {children}
    </motion.div>
  );
}

function Socials({ className = "" }: { className?: string }) {
  return (
    <div className={`flex justify-center gap-[24px] ${className}`}>
      <a href={about.linkedin} aria-label="LinkedIn" target="_blank" rel="noreferrer"><Image src="/images/about/icons/linkedin.png" alt="" width={58} height={58} className="h-[58px] w-[58px]" /></a>
      <a href={about.email} aria-label="Email"><Image src="/images/about/icons/mail.png" alt="" width={58} height={58} className="h-[58px] w-[58px]" /></a>
    </div>
  );
}

function Desktop() {
  return (
    <div className="relative mx-auto hidden w-full max-w-[1440px] md:block [--u:calc(min(100vw,1440px)/1440)]" style={{ height: u(4128) }}>
      <p className="absolute inset-x-0 text-center font-display" style={{ top: u(163), fontSize: u(24.4) }}>{about.kicker}</p>
      <h1 className="absolute inset-x-0 text-center font-display font-normal text-brand" style={{ top: u(200), fontSize: u(50) }}>{about.title}</h1>

      {about.polaroids.map((p) => (
        <Rise key={p.src} className="absolute" style={{ left: u(p.x - 13), top: u(p.y - 13), width: u(p.w + 26), height: u(p.h + 58) }}>
          <Polaroid p={p} className="relative h-full w-full" style={{ rotate: `${p.rotate}deg` }} />
        </Rise>
      ))}

      <Rise className="absolute" style={{ left: u(335), top: u(830), width: u(755) }}>
        <h2 className="font-display font-normal" style={{ fontSize: u(30) }}>{about.welcome}</h2>
        <div className="font-body text-black" style={{ marginTop: u(26), fontSize: u(18.5), lineHeight: u(28) }}>
          {about.bio.map((runs, i) => (
            <p key={i} style={{ marginTop: i ? u(36) : 0 }}><Text runs={runs} /></p>
          ))}
        </div>
      </Rise>

      <h2 className="absolute font-display font-normal " style={{ left: u(531), top: u(1857), fontSize: u(74), lineHeight: u(81) }}>
        <span className="block">{about.sliceTitle[0]}</span>
        <span className="block" style={{ paddingLeft: u(184) }}>{about.sliceTitle[1]}</span>
      </h2>
      {about.slices.map((s, i) => (
        <Rise key={s.n} className="absolute" style={{ left: u(s.x), top: u(s.y), width: u(s.w), height: u(s.h) }}>
          <span className={`absolute font-body text-muted ${i % 2 ? "right-0" : "left-0"}`} style={{ bottom: "100%", marginBottom: u(6), fontSize: u(13) }}>{`{ ${s.n} }`}</span>
          <Image src={s.src} alt="" fill sizes="270px" className="object-cover" draggable={false} />
        </Rise>
      ))}

      <h3 className="absolute font-display font-normal" style={{ left: u(60), top: u(2512), fontSize: u(33) }}>+ Work</h3>
      <div className="absolute h-px bg-black/60" style={{ left: u(60), right: u(60), top: u(2562) }} />
      {about.work.map((e, i) => (
        <div key={e.place} className="absolute inset-x-0 flex items-center" style={{ top: u(2641 + i * 104), height: u(104) }}>
          <Name e={e} className="absolute font-display" style={{ left: u(190), fontSize: u(32) }} />
          <span className="absolute font-body text-muted" style={{ left: u(715), fontSize: u(20.5) }}>{e.role}</span>
        </div>
      ))}

      <h3 className="absolute font-display font-normal" style={{ left: u(80), top: u(3445), fontSize: u(33) }}>+ Education</h3>
      <div className="absolute h-px bg-black/60" style={{ left: u(80), right: u(79), top: u(3490) }} />
      {about.education.map((e, i) => (
        <div key={e.place} className="absolute inset-x-0 flex items-center" style={{ top: u(3491 + i * 94), height: u(94) }}>
          <span className="absolute font-display" style={{ left: u(196), fontSize: u(32) }}>{e.place}</span>
          <span className="absolute font-body text-muted" style={{ left: u(702), fontSize: u(21) }}>{e.role}</span>
        </div>
      ))}

      <Rise className="absolute inset-x-0 text-center" style={{ top: u(3840) }}>
        <h2 className="font-display font-normal text-brand" style={{ fontSize: u(82) }}>{about.hello}</h2>
        <p className="font-display" style={{ marginTop: u(18), fontSize: u(32) }}>{about.helloSub}</p>
        <Socials className="mt-[23px]" />
      </Rise>
    </div>
  );
}

function Mobile() {
  return (
    <div className="px-5 pb-16 pt-[110px] md:hidden">
      <p className="text-center font-display text-[18px]">{about.kicker}</p>
      <h1 className="mt-3 text-center font-display text-[30px] font-normal text-brand">{about.title}</h1>

      <div className="-mx-5 mt-8 flex gap-4 overflow-x-auto px-5 pb-4">
        {about.polaroids.map((p) => (
          <Polaroid key={p.src} p={p} className="relative h-[330px] w-[210px] shrink-0" />
        ))}
      </div>

      <h2 className="mt-10 font-display text-[26px] font-normal">{about.welcome}</h2>
      <div className="mt-4 space-y-6 font-body text-[16px] leading-[1.6]">
        {about.bio.map((runs, i) => (
          <p key={i}><Text runs={runs} /></p>
        ))}
      </div>

      <h2 className="mt-16 font-display text-[48px] font-normal leading-[1.1]">
        {about.sliceTitle[0]}<br /><span className="pl-[30%]">{about.sliceTitle[1]}</span>
      </h2>
      <div className="mt-8 grid grid-cols-2 items-start gap-x-4 gap-y-8">
        {about.slices.map((s) => (
          <div key={s.n}>
            <p className="mb-1 font-body text-[12px] text-muted">{`{ ${s.n} }`}</p>
            <Image src={s.src} alt="" width={s.w * 2} height={s.h * 2} className="h-auto w-full" draggable={false} />
          </div>
        ))}
      </div>

      <h3 className="mt-16 border-b border-black/60 pb-3 font-display text-[24px] font-normal">+ Work</h3>
      <ul>
        {about.work.map((e) => (
          <li key={e.place} className="py-4">
            <Name e={e} className="font-display text-[22px]" />
            <p className="mt-1 font-body text-[14px] text-muted">{e.role}</p>
          </li>
        ))}
      </ul>
      <h3 className="mt-10 border-b border-black/60 pb-3 font-display text-[24px] font-normal">+ Education</h3>
      <ul>
        {about.education.map((e) => (
          <li key={e.place} className="py-4">
            <p className="font-display text-[22px]">{e.place}</p>
            <p className="mt-1 font-body text-[14px] text-muted">{e.role}</p>
          </li>
        ))}
      </ul>

      <div className="mt-16 text-center">
        <h2 className="font-display text-[44px] font-normal text-brand">{about.hello}</h2>
        <p className="mt-3 font-display text-[20px]">{about.helloSub}</p>
        <Socials className="mt-5" />
      </div>
    </div>
  );
}

export default function About() {
  return (
    <div className="relative">
      <div aria-hidden className="pointer-events-none absolute inset-0 hidden md:block" style={{ backgroundImage: guides }} />
      <Desktop />
      <Mobile />
    </div>
  );
}
