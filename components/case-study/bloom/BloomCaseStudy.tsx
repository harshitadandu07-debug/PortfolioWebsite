import Image from "next/image";
import type { ReactNode } from "react";
import BloomIcon, { type BloomIconName } from "@/components/icons/BloomIcons";
import ContactFooter from "@/components/layout/ContactFooter";
import TypeLine from "./TypeLine";
import {
  D,
  F,
  difference,
  iterations,
  missing,
  nav,
  opportunity,
  overview,
  problem,
  reflections,
  research,
  solutionCaptions,
  tldr,
  wear,
} from "@/content/case-studies/bloom";
import NextStory from "@/components/case-study/NextStory";
import RailSideNav from "@/components/case-study/RailSideNav";
import CharmScreen from "./CharmScreen";
import CharmVideo from "./CharmVideo";
import HeroScreens from "./HeroScreens";
import HeroVideo from "./HeroVideo";
import { layout, space, type } from "./tokens";

// Bloom case study, built from Harshita's "Case Study - Emotional Design" Figma frame and the comments on it.
// Type, spacing and colour come from ./tokens.ts; icons from components/icons/BloomIcons.tsx.

/* ── Primitives ─────────────────────────────────────────────────────────────────────────────────────────────────── */

/** A chapter of the story: hairline rule, eyebrow, then its heading (h2). */
function Chapter({ id, eyebrow, heading, headingHidden = false, rule = true, children }: { id: string; eyebrow: string; heading: ReactNode; headingHidden?: boolean; rule?: boolean; children: ReactNode }) {
  return (
    <section id={`cs-${id}`} aria-labelledby={`cs-${id}-title`} className={`scroll-mt-[80px] ${rule ? space.chapter : "mt-12 md:mt-16"}`}>
      <p className={type.eyebrow}>{eyebrow}</p>
      <h2 id={`cs-${id}-title`} className={headingHidden ? "sr-only" : `${type.heading} ${space.eyebrowToHeading}`}>
        {heading}
      </h2>
      {children}
    </section>
  );
}

/** Centered label between two hairlines, marking a turn in the story (e.g. from the solution back to the process). */
function Divider({ children }: { children: ReactNode }) {
  return (
    <div role="separator" aria-label={typeof children === "string" ? children : undefined} className="mt-24 flex items-center gap-6 md:mt-32">
      <span aria-hidden className="h-px flex-1 bg-[rgba(0,0,0,0.1)]" />
      <span className="font-body text-[18px] leading-none text-[#6e6e6e] md:text-[20px]">{children}</span>
      <span aria-hidden className="h-px flex-1 bg-[rgba(0,0,0,0.1)]" />
    </div>
  );
}

/** A part inside a chapter, with its own title (h3). */
function Part({ id, title, children, className = "" }: { id?: string; title: ReactNode; children?: ReactNode; className?: string }) {
  return (
    <div id={id ? `cs-${id}` : undefined} className={`scroll-mt-[80px] ${space.part} ${className}`}>
      <h3 className={type.blockTitle}>{title}</h3>
      {children}
    </div>
  );
}

/** Pastel callout with a thought bubble, replacing Figma's black-bordered boxes. */
function Thought({ children }: { children: ReactNode }) {
  return (
    <div className="flex items-center gap-4 rounded-[12px] bg-[#e8f0ff] px-5 py-5 md:gap-6 md:px-8 md:py-6">
      <BloomIcon name="thought" size={44} tint="#ffffff" className="text-[#1e1e1e]" />
      <p className={type.quote}>{children}</p>
    </div>
  );
}

function Caption({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <figcaption className={`${type.caption} ${space.mediaToCaption} ${className}`}>{children}</figcaption>;
}

/** The two cards under each iteration: what was wrong → what I changed. */
function BeforeAfterNotes({ problem, change }: { problem: string; change: string }) {
  return (
    <div className="mx-auto mt-8 flex max-w-[560px] flex-col items-center gap-3 sm:flex-row sm:items-stretch sm:gap-4">
      <div className="w-full rounded-[9px] border border-[#ddd] bg-[#fafafa] px-5 py-4 sm:w-[242px]">
        <p className={`${type.eyebrow} !text-[12px]`}>What I saw</p>
        <p className={`${type.note} mt-2 text-black`}>{problem}</p>
      </div>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={`${F}/right-arrow.svg`} alt="" width={14} height={14} className="rotate-90 self-center sm:rotate-0" />
      <div className="w-full rounded-[9px] border border-[#00ba25] bg-[#fafafa] px-5 py-4 sm:w-[242px]">
        <p className={`${type.eyebrow} !text-[12px] !text-[#327a27]`}>What I changed</p>
        <p className={`${type.note} mt-2 text-[#327a27]`}>{change}</p>
      </div>
    </div>
  );
}

/** "Structured breakup recovery apps": app icons orbiting the category, after Harshita's reference. */
function RecoveryApps() {
  const apps: { icon: BloomIconName; bg: string; x: number; y: number }[] = [
    { icon: "heartMend", bg: "#f6c7d8", x: 12, y: 30 },
    { icon: "moon", bg: "#d7ccff", x: 34, y: 8 },
    { icon: "leaf", bg: "#c8eecf", x: 64, y: 8 },
    { icon: "chat", bg: "#c4ecf1", x: 86, y: 30 },
    { icon: "checkIn", bg: "#ffe3a8", x: 84, y: 72 },
    { icon: "sparkle", bg: "#f6c7d8", x: 56, y: 90 },
    { icon: "breath", bg: "#d7ccff", x: 22, y: 78 },
  ];
  return (
    <div className="relative h-full w-full overflow-hidden bg-[linear-gradient(160deg,#eaf3ff,#cfe3ff)]">
      <svg aria-hidden className="absolute inset-0 h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none">
        <ellipse cx="50" cy="50" rx="37" ry="38" fill="none" stroke="#1e1e1e" strokeOpacity="0.35" strokeWidth="0.6" vectorEffect="non-scaling-stroke" />
      </svg>
      <p className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap font-body text-[14px] font-semibold text-[#1e1e1e]">Recovery apps</p>
      {apps.map((a) => (
        <span
          key={a.icon + a.x}
          aria-hidden
          className="absolute flex size-[38px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-[10px] border-2 border-[#1e1e1e] shadow-[2px_2px_0_#1e1e1e]"
          style={{ left: `${a.x}%`, top: `${a.y}%`, background: a.bg }}
        >
          <BloomIcon name={a.icon} size={26} tint="transparent" className="text-[#1e1e1e]" />
        </span>
      ))}
    </div>
  );
}

/* ── Page ───────────────────────────────────────────────────────────────────────────────────────────────────── */

export default function BloomCaseStudy() {
  return (
    <main className="bg-white">
      <RailSideNav sections={nav} />

      {/* Hero: the "Hero · Coping flows" honeycomb of Bloom screens from Figma. */}
      <HeroScreens />

      <div className={layout.page}>
        {/* Overview */}
        <section id="cs-overview" aria-labelledby="cs-overview-title" className="scroll-mt-[80px] grid gap-10 pt-16 md:grid-cols-[minmax(0,565px)_279px] md:justify-between md:gap-12 md:pt-[72px]">
          <div>
            <h1 id="cs-overview-title" className={type.title}>
              {overview.title}
            </h1>
            <p className={`${type.body} mt-4 max-w-[463px]`}>{overview.description}</p>
            <a
              href="#cs-tldr"
              className="mt-8 inline-flex min-h-[28px] items-center rounded-[14px] bg-[#3a60fe] px-[17.5px] py-1 font-body text-[16px] font-medium leading-[19.2px] text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3a60fe]"
            >
              Jump to Solution
            </a>
          </div>
          <div className="font-body text-[18px] leading-[25.2px] text-black md:pt-[7px]">
            <p className="font-bold">{overview.status}</p>
            <dl className="mt-[14px] space-y-[14px]">
              {overview.meta.map((m) => (
                <div key={m.label}>
                  <dt className="font-bold">{m.label}</dt>
                  <dd className="mt-[2px]">{m.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* Problem */}
        <Chapter id="problem" eyebrow="Problem" heading={problem.heading}>
          <div className={`relative ${space.headingToMedia} aspect-[1166/427] w-full overflow-hidden rounded-[24px] border border-black`}>
            <Image
              src={`${D}/letting-go.jpg`}
              alt="A woman holds a small yellow flower while another person's hand reaches across the frame"
              fill
              sizes="(min-width: 1094px) 1046px, 100vw"
              className="object-cover"
            />
          </div>
          <div className="mt-12 grid items-end gap-10 md:grid-cols-[299px_1fr_1fr] md:gap-x-12 md:gap-y-6">
            <p className="font-body text-[30px] font-semibold leading-[1.2] tracking-[-0.011em] text-black md:row-span-2 md:self-end md:text-[36px]">{problem.lead}</p>
            {problem.stats.map((s) => (
              <div key={s.n}>
                <p className={type.stat}>{s.n}</p>
                <p className="mt-[6px] max-w-[288px] font-body text-[16px] leading-[22px] text-[#6a6a6a]">{s.label}</p>
              </div>
            ))}
            {/* Sits under the numbers, starting at the first stat's left edge. */}
            <TypeLine text={problem.after} className={`${type.body} -mt-4 !font-semibold !text-[#1e1e1e] md:col-span-2 md:col-start-2 md:mt-0`} />
          </div>

          {/* Opportunity: the how-might-we, set as the chapter's turning point. */}
          <div id="cs-opportunity" className={`scroll-mt-[80px] ${space.part} rounded-[12px] bg-[#e8f0ff] px-6 py-8 md:px-10 md:py-10`}>
            <p className={type.eyebrow}>Opportunity</p>
            <p className={`${type.heading} ${space.eyebrowToHeading}`}>{opportunity}</p>
          </div>

          <Part id="difference" title="What difference did we make?">
            <ul className={`${space.headingToMedia} grid md:grid-cols-3 ${space.gutter}`}>
              {difference.map((d) => (
                <li key={d.title} className="flex items-end justify-center gap-4 rounded-[8px] border border-[rgba(0,0,0,0.12)] bg-[#f8f8f8] px-4 py-10">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={`${F}/arrow-down-1.svg`}
                    alt={d.arrow === "up" ? "Increase:" : "Decrease:"}
                    width={27}
                    height={88}
                    className="h-[88px] w-[27px] shrink-0"
                    style={{ transform: `rotate(${d.tilt}deg)${d.arrow === "up" ? " scaleY(-1)" : ""}` }}
                  />
                  <div className="font-body font-medium">
                    <h4 className="text-[22px] leading-[24px] text-[#393f5e] md:text-[24px]">{d.title}</h4>
                    <p className="mt-1 w-[234px] max-w-full text-[16px] leading-[1.5] tracking-[-0.022em] text-[#1e1e1e]">{d.body}</p>
                  </div>
                </li>
              ))}
            </ul>
          </Part>
        </Chapter>

        {/* TL;DR + solution */}
        <Chapter id="tldr" eyebrow="TL;DR" heading={tldr.intro} headingHidden>
          <div className={space.eyebrowToHeading}>
            <Thought>{tldr.thought}</Thought>
          </div>
          <p aria-hidden className={`${type.heading} mt-10`}>{tldr.intro}</p>
          <p className={`${type.body} mt-2`}>{tldr.grounding}</p>

          {/* Ways to wear or carry Bloom: the three mockups from the deck, in a grey panel, under one caption. */}
          <figure className={space.headingToMedia}>
            <ul className="grid grid-cols-1 gap-6 rounded-[8px] border border-[rgba(0,0,0,0.12)] bg-[#f8f8f8] px-6 py-10 sm:grid-cols-3 md:px-16">
              {wear.items.map((w) => (
                <li key={w.src} className="overflow-hidden rounded-[16px]">
                  <Image src={w.src} alt={w.alt} width={w.w} height={w.h} sizes="(min-width: 640px) 33vw, 100vw" className="aspect-[3/4] h-auto w-full object-cover" />
                </li>
              ))}
            </ul>
            <Caption className="text-center">{wear.caption}</Caption>
          </figure>

          {/* The Bloom film, framed like the problem image. */}
          <div className={space.part}>
            <h3 className={type.heading}>{solutionCaptions.demo}</h3>
            <div className={`relative ${space.headingToMedia} aspect-video w-full overflow-hidden rounded-[24px] border border-black bg-black`}>
              <HeroVideo src="/videos/case-studies/bloom/bloom-film-v2.mp4" poster={`${D}/film-poster.jpg`} />
            </div>
          </div>
        </Chapter>

        {/* Research */}
        {/* From the solution back to how it came about. */}
        <Divider>Before we got here</Divider>

        <Chapter id="research" eyebrow="Research" heading="Research findings" headingHidden rule={false}>
          <ul className="mt-8 flex flex-col gap-4 md:relative md:mt-[38px] md:block md:h-[423px]">
            {research.notes.map((n, i) => (
              <li
                key={n.title}
                className={`rounded-[8px] border border-[rgba(0,0,0,0.12)] bg-[#ffeb9c] px-6 py-3 text-[#1e1e1e] md:absolute ${
                  ["md:left-[214px] md:top-[32px] md:w-[342px]", "md:left-[582px] md:top-[123px] md:w-[348px]", "md:left-[116px] md:top-[228px] md:w-[430px]"][i]
                }`}
              >
                <h3 className="font-body text-[22px] font-bold leading-[1.15] tracking-[-0.022em] md:text-[24px]">{n.title}</h3>
                <p className="mt-1 font-body text-[16px] leading-[1.6] tracking-[-0.02em] text-[#292a27]">{n.body}</p>
              </li>
            ))}
          </ul>
          <p className={`${type.caption} mt-6 text-center`}>{research.methods}</p>

          <Part id="missing" title="What was missing in the current solutions?">
            <ul className={`${space.headingToMedia} grid sm:grid-cols-2 md:grid-cols-3 ${space.gutter}`}>
              {missing.map((m) => (
                <li key={m.title} className="flex flex-col rounded-[8px] border border-[rgba(0,0,0,0.12)] bg-[#f8f8f8] p-5 md:p-6">
                  <div className="relative aspect-[239/198] w-full overflow-hidden">
                    {m.visual === "apps" ? (
                      <RecoveryApps />
                    ) : (
                      <Image
                        src={m.visual === "blocker" ? `${D}/blocker-app.jpg` : `${D}/ai-chat.jpg`}
                        alt={m.visual === "blocker" ? "A screen-time app with cartoon blob characters and the line It's not a blocker" : "A blank AI chat box reading Message ChatGPT"}
                        fill
                        sizes="(min-width: 768px) 320px, 100vw"
                        className="object-cover"
                      />
                    )}
                  </div>
                  <h4 className={`${type.subheading} mt-4`}>{m.title}</h4>
                  <p className="mt-1 font-body text-[14px] leading-[20px] tracking-[-0.011em] text-[#d61f1f]">{m.gap}</p>
                </li>
              ))}
            </ul>
          </Part>
        </Chapter>

        {/* Iterations: one chapter, one part per iteration. */}
        <Chapter id="iterations" eyebrow="Iterations" heading="Key iterations" headingHidden>
        {iterations.map((it, idx) => (
          <section key={it.id} id={`cs-${it.id}`} aria-labelledby={`cs-${it.id}-title`} className={`scroll-mt-[80px] ${idx === 0 ? space.eyebrowToHeading : space.part}`}>
            <h3 id={`cs-${it.id}-title`} className={type.heading}>
              <span className="mr-3 font-light text-[#6e6e6e]">{String(idx + 1).padStart(2, "0")}</span>
              {it.title}
            </h3>
            {it.callout && (
              <div className="mt-6">
                <Thought>
                  {it.callout.text}
                  {"cite" in it.callout && it.callout.cite && (
                    <>
                      {" "}
                      <a href={it.callout.cite.href} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-[#3a60fe] focus-visible:outline-2 focus-visible:outline-[#3a60fe]">
                        {it.callout.cite.label}
                        <span className="sr-only"> (opens in a new tab)</span>
                      </a>
                    </>
                  )}
                </Thought>
              </div>
            )}
            <div className="mt-6 grid gap-10 rounded-[8px] border border-[rgba(0,0,0,0.12)] bg-[#f8f8f8] px-6 py-10 sm:grid-cols-2 md:px-16">
              {[
                { key: "before", label: "Before", screen: it.before, video: it.video?.before, quote: it.quotes?.[0] },
                { key: "after", label: "After", screen: it.after, video: it.video?.after, quote: it.quotes?.[1] },
              ].map((s) => (
                <div key={s.key} className="flex flex-col items-center justify-end text-center">
                  {s.quote && <p className="mb-6 max-w-[300px] font-body text-[14px] font-medium italic leading-[19.5px] text-black">{s.quote}</p>}
                  <p className={`${type.eyebrow} mb-4 ${s.key === "after" ? "!text-[#327a27]" : ""}`}>{s.label}</p>
                  {s.video ? <CharmVideo src={s.video} label={s.label} /> : <CharmScreen screen={s.screen} label={s.label} />}
                </div>
              ))}
            </div>
            <BeforeAfterNotes problem={it.problem} change={it.change} />
          </section>
        ))}
        </Chapter>

        {/* Reflections */}
        <Chapter id="reflections" eyebrow="Reflections" heading="Reflections" headingHidden>
          <div className={`${space.eyebrowToHeading} space-y-4`}>
            {reflections.map((r) => (
              <p key={r.lead} className="font-body text-[16px] leading-[1.5] tracking-[-0.022em] text-[#1e1e1e] md:text-[18px]">
                <b className="font-bold">{r.lead}</b> <span className="font-medium">{r.rest}</span>
              </p>
            ))}
          </div>
        </Chapter>
      </div>

      <NextStory current="bloom" />
      <ContactFooter />
    </main>
  );
}
