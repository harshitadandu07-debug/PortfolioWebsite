import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import BloomIcon, { type BloomIconName } from "@/components/icons/BloomIcons";
import ContactFooter from "@/components/layout/ContactFooter";
import SideNav from "@/components/case-study/SideNav";
import {
  D,
  F,
  difference,
  iterations,
  missing,
  nav,
  next,
  opportunity,
  overview,
  problem,
  reflections,
  research,
  solutionCaptions,
  stepQuotes,
  tldr,
} from "@/content/case-studies/bloom";
import CharmScreen from "./CharmScreen";
import HeroVideo from "./HeroVideo";
import { layout, space, type } from "./tokens";

// Bloom case study, built from Harshita's "Case Study - Emotional Design" Figma frame and the comments on it.
// Type, spacing and colour come from ./tokens.ts; icons from components/icons/BloomIcons.tsx.

/* ── Primitives ─────────────────────────────────────────────────────────────────────────────────────────────────── */

function Section({ id, eyebrow, center = false, children, className = "" }: { id: string; eyebrow?: string; center?: boolean; children: ReactNode; className?: string }) {
  return (
    <section id={`cs-${id}`} aria-labelledby={eyebrow ? `cs-${id}-label` : undefined} className={`scroll-mt-[80px] ${space.section} ${className}`}>
      {eyebrow && (
        <p id={`cs-${id}-label`} className={`${type.eyebrow} ${center ? "text-center" : ""}`}>
          {eyebrow}
        </p>
      )}
      {children}
    </section>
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
      <SideNav sections={nav.map((n) => ({ ...n, block: 0 }))} />

      {/* Hero: Figma's cream → lilac → plum gradient, with the Bloom film framed on top like the problem image. */}
      <section aria-label="Bloom concept film" className="w-full bg-[linear-gradient(180deg,#f8f5f0_0%,#e2ace6_45%,#2f0710_100%)] px-5 pb-12 pt-[88px] md:px-6 md:pb-16 md:pt-[104px]">
        <div className="relative mx-auto aspect-video w-full max-w-[1046px] overflow-hidden rounded-[24px] border border-black bg-black">
          <HeroVideo src="/videos/case-studies/bloom/bloom-film.mp4" poster={`${D}/film-poster.jpg`} />
        </div>
      </section>

      <div className={layout.page}>
        {/* Overview */}
        <section id="cs-overview" aria-labelledby="cs-overview-title" className="scroll-mt-[80px] grid gap-10 pt-16 md:grid-cols-[minmax(0,565px)_279px] md:justify-between md:gap-12 md:pt-[100px]">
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
        <Section id="problem" eyebrow="Problem">
          <h2 className={`${type.heading} ${space.eyebrowToHeading}`}>{problem.heading}</h2>
          <div className={`relative ${space.headingToMedia} aspect-[1166/427] w-full overflow-hidden rounded-[24px] border border-black`}>
            <Image
              src={`${D}/letting-go.jpg`}
              alt="A woman holds a small yellow flower while another person's hand reaches across the frame"
              fill
              sizes="(min-width: 1094px) 1046px, 100vw"
              className="object-cover"
            />
          </div>
          <div className="mt-12 grid items-end gap-10 md:grid-cols-[299px_1fr_1fr] md:gap-12 md:pl-4">
            <p className="font-body text-[30px] font-semibold leading-[1.2] tracking-[-0.011em] text-black md:text-[36px]">{problem.lead}</p>
            {problem.stats.map((s) => (
              <div key={s.n}>
                <p className={type.stat}>{s.n}</p>
                <p className="mt-[6px] max-w-[288px] font-body text-[16px] leading-[22px] text-[#6a6a6a]">{s.label}</p>
              </div>
            ))}
          </div>
        </Section>

        {/* What difference did we make? */}
        <Section id="difference" eyebrow="What difference did we make?">
          <ul className={`mt-6 grid md:grid-cols-3 ${space.gutter}`}>
            {difference.map((d) => (
              <li key={d.title} className="flex items-end justify-center gap-4 rounded-[8px] border border-[rgba(0,0,0,0.12)] bg-[#f8f8f8] px-4 py-10">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={`${F}/arrow-down-1.svg`}
                  alt={d.arrow === "up" ? "Increase:" : "Decrease:"}
                  width={27}
                  height={88}
                  className="h-[88px] w-[27px] shrink-0"
                  style={{ transform: `${d.arrow === "up" ? "scaleY(-1) " : ""}rotate(${d.tilt}deg)` }}
                />
                <div className="font-body font-medium">
                  <h3 className="text-[22px] leading-[24px] text-[#393f5e] md:text-[24px]">{d.title}</h3>
                  <p className="mt-1 w-[234px] max-w-full text-[16px] leading-[1.5] tracking-[-0.022em] text-[#1e1e1e]">{d.body}</p>
                </div>
              </li>
            ))}
          </ul>
        </Section>

        {/* Opportunity */}
        <Section id="opportunity" eyebrow="Opportunity" className="md:!mt-[120px]">
          <h2 className={`${type.heading} ${space.eyebrowToHeading} !text-[rgba(0,0,0,0.8)]`}>{opportunity}</h2>
        </Section>

        {/* TL;DR + solution */}
        <Section id="tldr" eyebrow="TL;DR">
          <div className="mt-4">
            <Thought>{tldr.thought}</Thought>
          </div>
          <h2 className={`${type.heading} mt-6 !text-[rgba(0,0,0,0.8)]`}>{tldr.intro}</h2>
          <p className={`${type.body} mt-2 !text-[rgba(0,0,0,0.8)]`}>{tldr.grounding}</p>

          {/* Breathe → Reflect → Choose, with tester quotes on hover or focus. */}
          <figure className={space.headingToMedia}>
            <div className="relative overflow-hidden rounded-[8px]">
              <Image
                src={`${F}/breathe-reflect-choose.png`}
                alt="Three round Bloom screens on a dark background: Breathe in, What was happening when you started having second thoughts?, and What would you like to do?, labelled Breathe, Reflect and Choose"
                width={2092}
                height={790}
                sizes="(min-width: 1094px) 1046px, 100vw"
                className="h-auto w-full"
              />
              {stepQuotes.map((q, i) => (
                <div key={q.step} className="group absolute top-[22%] h-[62%] w-[17%] -translate-x-1/2" style={{ left: q.left }}>
                  <button
                    type="button"
                    aria-describedby={`cs-quote-${i}`}
                    className="h-full w-full cursor-help rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8fe6f3]"
                  >
                    <span className="sr-only">{q.step}: what testers said</span>
                  </button>
                  <span
                    id={`cs-quote-${i}`}
                    role="tooltip"
                    className="pointer-events-none absolute bottom-[calc(100%-8px)] left-1/2 z-10 w-[220px] -translate-x-1/2 rounded-[12px] bg-white px-4 py-3 font-body text-[14px] italic leading-[1.45] text-[#1e1e1e] opacity-0 shadow-[0_10px_30px_rgba(0,0,0,0.3)] transition-opacity group-focus-within:opacity-100 group-hover:opacity-100 motion-reduce:transition-none max-md:hidden"
                  >
                    {q.quote}
                  </span>
                </div>
              ))}
            </div>
            <Caption>{solutionCaptions.banner}</Caption>
          </figure>

          <div className="mt-10 grid gap-10 md:grid-cols-2 md:gap-[136px]">
            <figure>
              <Image
                src={`${F}/two-ways.png`}
                alt="Bloom's round screen asking What would you like to do?, with Having second thoughts, Need to clear my head and Looking for a distraction, over a soft blurred flower"
                width={910}
                height={934}
                sizes="(min-width: 768px) 455px, 100vw"
                className="mx-auto h-auto w-full max-w-[455px]"
              />
              <Caption className="max-w-[430px]">{solutionCaptions.twoWays}</Caption>
            </figure>
            <figure>
              {/* Subtle gradient blur behind the screen, as asked in Figma. */}
              <div className="relative mx-auto flex aspect-[455/467] w-full max-w-[455px] items-center justify-center overflow-hidden rounded-[16px] bg-[#f7f9ff]">
                <div aria-hidden className="absolute left-[8%] top-[12%] size-[55%] rounded-full bg-[#c4ecf1] opacity-70 blur-[60px]" />
                <div aria-hidden className="absolute bottom-[8%] right-[6%] size-[50%] rounded-full bg-[#e2ace6] opacity-60 blur-[60px]" />
                <div aria-hidden className="absolute bottom-[20%] left-[20%] size-[35%] rounded-full bg-[#ffe3a8] opacity-50 blur-[50px]" />
                <Image
                  src={`${F}/call-a-friend.png`}
                  alt="Bloom's round screen asking What would feel supportive tonight?, suggesting Call a friend, with position dots, a mic button and Select"
                  width={572}
                  height={518}
                  sizes="(min-width: 768px) 286px, 63vw"
                  className="relative h-auto w-[63%] mix-blend-multiply"
                />
              </div>
              <Caption className="max-w-[430px]">{solutionCaptions.activities}</Caption>
            </figure>
          </div>

          {/* TODO(Harshita): swap these stills for the recording of how reflection looks (Figma comment). */}
          <figure className="mt-10">
            <div
              className="flex flex-col items-center justify-center gap-4 rounded-[8px] px-6 py-10 sm:flex-row md:min-h-[425px] md:gap-8"
              style={{ background: "radial-gradient(ellipse at 50% 50%, #0d2e33 0%, #081d21 30%, #000 100%)" }}
            >
              {[
                { src: "awareness-lattice.png", alt: "A lattice of dots of light on the round screen" },
                { src: "awareness-resting.png", alt: "The lattice settles into pastel circles, one for each trigger, around Bloom" },
                { src: "awareness-open.png", alt: "An orange circle opened to read: Old photos, came up 3 times, mostly late at night" },
              ].map((s, i) => (
                <div key={s.src} className="flex items-center gap-4 md:gap-8">
                  {i > 0 && (
                    <svg aria-hidden width="28" height="14" viewBox="0 0 28 14" fill="none" stroke="#8fe6f3" strokeWidth="1.6" strokeLinecap="round" className="max-sm:rotate-90">
                      <path d="M1 7h25M20 1l6 6-6 6" />
                    </svg>
                  )}
                  <Image src={`${F}/${s.src}`} alt={s.alt} width={436} height={436} sizes="240px" className="h-auto w-[200px] [clip-path:circle(47.5%_at_50%_50%)] md:w-[240px]" />
                </div>
              ))}
            </div>
            <Caption>{solutionCaptions.checkIns}</Caption>
          </figure>
        </Section>

        {/* Research */}
        <Section id="research" eyebrow="Research">
          <h2 className="sr-only">Research findings</h2>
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
          <p className={`${type.caption} mt-6`}>{research.methods}</p>
        </Section>

        {/* What was missing */}
        <Section id="missing" eyebrow="What was missing in the current solutions?" center>
          <h2 className="sr-only">What was missing in the current solutions</h2>
          <ul className={`mx-auto mt-6 grid max-w-[960px] sm:grid-cols-2 md:grid-cols-3 ${space.gutter}`}>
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
                      sizes="(min-width: 768px) 280px, 100vw"
                      className="object-cover"
                    />
                  )}
                </div>
                <h3 className={`${type.subheading} mt-4`}>{m.title}</h3>
                <p className="mt-1 font-body text-[14px] leading-[20px] tracking-[-0.011em] text-[#d61f1f]">{m.gap}</p>
              </li>
            ))}
          </ul>
        </Section>

        {/* Iterations */}
        {iterations.map((it) => (
          <section key={it.id} id={`cs-${it.id}`} aria-labelledby={`cs-${it.id}-title`} className={`scroll-mt-[80px] ${space.section}`}>
            <h2 id={`cs-${it.id}-title`} className="font-body text-[22px] font-semibold leading-[32px] text-black md:text-[24px]">
              {it.title}
            </h2>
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
            <div className="mt-6 grid gap-10 bg-[#f8f8f8] px-6 py-10 sm:grid-cols-2 md:px-16">
              {[
                { key: "before", label: "Before", screen: it.before, quote: it.quotes?.[0] },
                { key: "after", label: "After", screen: it.after, quote: it.quotes?.[1] },
              ].map((s) => (
                <div key={s.key} className="flex flex-col items-center text-center">
                  {s.quote && <p className="mb-6 max-w-[300px] font-body text-[14px] font-medium italic leading-[19.5px] text-black">{s.quote}</p>}
                  <p className={`${type.eyebrow} mb-4 ${s.key === "after" ? "!text-[#327a27]" : ""}`}>{s.label}</p>
                  <CharmScreen screen={s.screen} label={s.label} />
                </div>
              ))}
            </div>
            <BeforeAfterNotes problem={it.problem} change={it.change} />
          </section>
        ))}

        {/* Reflections */}
        <Section id="reflections" eyebrow="Reflections">
          <h2 className="sr-only">Reflections</h2>
          <div className="mt-[30px] space-y-2">
            {reflections.map((r) => (
              <p key={r.lead} className="font-body text-[16px] leading-[1.5] tracking-[-0.022em] text-[#1e1e1e] md:text-[18px]">
                <b className="font-bold">{r.lead}</b> <span className="font-medium">{r.rest}</span>
              </p>
            ))}
          </div>
        </Section>
      </div>

      {/* Next story */}
      <section aria-labelledby="cs-next-title" className="mx-auto mt-20 flex flex-col items-center px-5 md:mt-[80px]">
        <h2 id="cs-next-title" className="text-center font-body text-[20px] font-semibold leading-[28.8px] text-black md:text-[24px]">
          {next.heading}
        </h2>
        <Link href={next.href} className="group mt-9 block w-full max-w-[555px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3a60fe]">
          <div className="overflow-hidden rounded-[8px]">
            <Image src={next.image.src} alt="" width={next.image.w} height={next.image.h} sizes="555px" className="h-auto w-full transition-transform duration-500 group-hover:scale-[1.02] motion-reduce:transition-none" />
          </div>
          <p className="mt-2 font-body text-[16px] font-semibold leading-[1.4] text-black">{next.title}</p>
          <p className="mt-2 font-body text-[14px] text-[#6e6e6e]">{next.tags}</p>
        </Link>
      </section>
      <ContactFooter />
    </main>
  );
}
