import Image from "next/image";
import type { ReactNode } from "react";
import HomeFooter from "@/components/layout/HomeFooter";
import type { Block } from "@/content/case-studies/types";
import legacy from "@/content/case-studies/doodlelearning";
import BeforeAfter from "../BeforeAfter";
import NextStory from "../NextStory";
import HeroVideo from "../bloom/HeroVideo";
import RailSideNav from "../RailSideNav";
import { space, surface, type } from "../doodlelearning/tokens";
import {
  AchievableFinal,
  AchievablePath,
  AchievableThresholds,
  Caption,
  CompetitiveAnalysis,
  ConsistencyFinal,
  Explorations,
  Glow,
  IMG,
  LearnersChart,
  Preview,
  ProblemVenn,
  PrototypeVideo,
  RollingFinal,
  RollingIteration,
  VID,
} from "./Figures";
import Tabs from "./Tabs";

// Target Gauge case study, laid out from the Figma frame "Target Gauge · Case study outline" (node 554:212) on the same
// column, type and spacing tokens as the Discovery Education and Mystery Science pages. Per Harshita's comment the
// page says "student" throughout, where the frame still has "child" or "children".

const nav = [
  { id: "overview", label: "Overview" },
  { id: "at-a-glance", label: "Impact" },
  { id: "preview", label: "Sneak peek" },
  { id: "problem", label: "Problem" },
  { id: "goal", label: "Goal" },
  { id: "competitive-analysis", label: "Competitive analysis" },
  { id: "explorations", label: "Explorations" },
  { id: "decision-1", label: "Design decision 1" },
  { id: "decision-2", label: "Design decision 2" },
  { id: "decision-3", label: "Design decision 3" },
  { id: "wrap", label: "Final redesign" },
  { id: "next-steps", label: "Next steps" },
  { id: "reflections", label: "Reflections" },
];

function Section({ id, children, className = space.section }: { id: string; children: ReactNode; className?: string }) {
  return (
    <section id={`cs-${id}`} className={`scroll-mt-[72px] ${className}`}>
      {children}
    </section>
  );
}

// Headings on this page are 24/32 on desktop, one step down from the 28px H2 (Harshita, 2 Jan 2027).
const heading = `${type.heading} md:!text-[24px] md:!leading-[32px]`;

function Head({ eyebrow, children }: { eyebrow: string; children?: ReactNode }) {
  return (
    <>
      <p className={type.eyebrow}>{eyebrow}</p>
      {children && <h2 className={`${heading} ${space.eyebrow}`}>{children}</h2>}
    </>
  );
}

// Body text on this page is the overview's 16/22 throughout (Harshita, 2 Jan 2027).
const P = ({ children, className = space.text }: { children: ReactNode; className?: string }) => <p className={`${type.lead} measure ${className}`}>{children}</p>;
const Question = ({ children }: { children: ReactNode }) => <h3 className={`${heading} ${space.block}`}>{children}</h3>;

// The quote panel from the Discovery Education page, in this frame's blue.
function Quote({ children, who, className = "" }: { children: ReactNode; who: string; className?: string }) {
  return (
    <blockquote className={`flex gap-4 rounded-[8px] bg-[#0071bc]/10 px-5 py-5 md:px-6 md:py-6 ${className}`}>
      <svg aria-hidden width="20" height="16" viewBox="0 0 28 22" className="mt-0.5 shrink-0 text-[#0071bc]">
        <path fill="currentColor" d="M0 22V13.2C0 9.6 .9 6.6 2.6 4.2 4.3 1.8 6.8.4 10 0l1.1 2.9C9.2 3.5 7.8 4.6 6.9 6.2 6 7.7 5.6 9.3 5.7 11H11v11H0Zm17 0V13.2c0-3.6.9-6.6 2.6-9C21.3 1.8 23.8.4 27 0l1 2.9c-1.9.6-3.3 1.7-4.2 3.3-.9 1.5-1.3 3.1-1.2 4.8H28v11H17Z" />
      </svg>
      <p className="type-body-xs text-[#3d3d3d]">
        “{children}” <span className="inline-block text-[#5f5f5f]">— {who}</span>
      </p>
    </blockquote>
  );
}

const Blue = ({ children }: { children: ReactNode }) => <span className="text-[#0071bc]">{children}</span>;
const voices: { who: string; img: string; w: number; h: number; quote: ReactNode }[] = [
  { who: "Product Designer", img: "portrait-product-designer.png", w: 299, h: 320, quote: <>“I never understood how the gauge worked before, now, at a glance, it&apos;s super clear. It&apos;s just <Blue>very easy to understand how the system works</Blue>”</> },
  { who: "Senior Product Designer", img: "portrait-senior-designer.png", w: 301, h: 320, quote: <>“I <Blue>love the micro animations</Blue> you&apos;ve added. They make it super clear ... you&apos;re not losing out on anything.”</> },
  { who: "Product Manager", img: "portrait-product-manager.png", w: 341, h: 320, quote: <>“We want to make sure that we get this live because the thinking is so good, <Blue>excited for the redesign to go live</Blue>”</> },
];

// Icons instead of numbers (Harshita's comment): brain, calendar and headset from Lucide (ISC), drawn on the UI Kit's
// 24px grid in its signature blue.
const success: { label: string; icon: ReactNode }[] = [
  {
    label: "Improved comprehension",
    icon: <path d="M12 18V5M15 13a4.17 4.17 0 0 1-3-4 4.17 4.17 0 0 1-3 4M17.707 6.294A3 3 0 1 0 12 5a3 3 0 1 0-5.707 1.294M17.996 5.125a4 4 0 0 1 2.526 5.77M18 18a4 4 0 0 0 2-7.465M19.967 17.482a4 4 0 1 1-7.967.517 4 4 0 1 1-7.967-.517M6 18a4 4 0 0 1-2-7.465M6.004 5.125a4 4 0 0 0-2.526 5.77" />,
  },
  {
    label: "Consistent engagement",
    icon: <path d="M8 2v3M16 2v3M5 3h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2ZM3 9h18M9 15l2 2 4-4" />,
  },
  {
    label: "Reduced support enquiries",
    icon: <path d="M3 11h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2zm0 0a9 9 0 1 1 18 0m0 0v5a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2zM21 16v2a4 4 0 0 1-4 4h-5" />,
  },
];

// Figma 829:7693. `w` is the sketch's width inside its grey panel.
const reflections = [
  {
    title: "Constraints shape every stage of the design process",
    body: "We couldn’t speak to students directly within our timeline, so I turned to the people who worked closely with them. Even during ideation, I had to think about what we could realistically build and how much of the existing experience was worth keeping. I learned that bringing constraints into the conversation early made it easier to decide where to focus my efforts.",
    img: { src: "constraints.png", width: 920, height: 674, w: 320, alt: "Sketch: three overlapping circles for time, feasibility and familiarity. An arrow points to the middle, asking “What can we build?”" },
  },
  {
    title: "Evaluating each iteration helped me make better design decisions",
    body: "With over 40 design variations, I found it helpful to document how each one addressed our user needs, business goals and technical requirements. This made it easier to spot recurring gaps across designs and gave me a clearer understanding of what to explore next.",
    img: { src: "iterations.png", width: 1073, height: 425, w: 440, alt: "Sketch: three checklists in a row with one, two and then three boxes ticked. The empty box on the second is circled: “What’s missing?”" },
    caption: "Identifying gaps and addressing them in subsequent designs",
  },
  {
    title: "Designing for consistency also means designing for missed days",
    body: "It’s easy to design rewards for students who consistently meet their targets. The bigger challenge was figuring out how to encourage those who struggled to keep up. This taught me to evaluate motivational features by how well they support students when they’re falling behind, just as much as when they’re succeeding.",
    img: { src: "missed-days.png", width: 1103, height: 270, w: 440, alt: "Sketch: a week with a star on every day except Thursday. An arrow jumps from Wednesday to Friday: “Welcome back!”" },
  },
];

// The Before/After switch (with its grabbing hands) from the sign-up case study, opening on After.
const toggle = legacy.blocks.find((b) => b.kind === "toggle") as Extract<Block, { kind: "toggle" }>;

export default function TargetGauge() {
  return (
    <HomeFooter paper="white">
      <main className="bg-white pt-[56px]">
        <RailSideNav sections={nav} />

        {/* Hero: the promo film, edge to edge below the site menu. Its height leaves room for the title on the first screen; what
            doesn't fit is cropped from the top (the film's own logo bar). Expand shows it whole. */}
        <section className="relative aspect-video w-full overflow-hidden md:aspect-auto md:h-[max(44vw,min(56.25vw,calc(100svh-172px)))]">
          <HeroVideo bleed videoClassName="object-bottom" src={`${VID}/target-gauge-promo.mp4`} poster={`${IMG}/video-poster.jpg`} label="Target Gauge redesign promo film" />
        </section>

        <div className="cs-page">
          <Section id="overview" className="cs-overview pt-12 md:pt-16">
            <div className="min-w-0">
              <h1 className={type.title}>DoodleLearning</h1>
              <p className={`${type.lead} mt-5`}>
                DoodleLearning’s Target Gauge helps students track progress towards personalized learning targets. However, complex visual indicators made progress difficult to understand and discouraged consistent learning, a key retention concern given that <b>~45% of reported free-trial cancellations were attributed to insufficient usage.</b>
              </p>
              <p className={`${type.lead} mt-4`}>
                I identified the business opportunity, <b>led discovery and owned the redesign</b> of the progress tracking and rewards experience through <b>iterative design and prototyping</b>, collaborating with cross-functional teams to assess feasibility and align on a design direction.
              </p>
              <a href="#cs-decision-1" className="mt-8 inline-flex h-10 items-center rounded-full bg-[#0071bc] px-5 type-body-s font-semibold text-white transition-colors hover:bg-[#005f9e]">
                Jump to solution
              </a>
            </div>
            <dl className="type-body-s min-w-0 space-y-6 text-[#3d3d3d]">
              {[
                ["Status", ["Ongoing rollout"]],
                ["Role", ["Product Design Intern, Growth"]],
                ["Timeline", ["3 months"]],
                ["Team", ["1 Product Manager", "2 Product Designers", "1 Engineer", "1 Data Analyst", "Customer Support"]],
              ].map(([k, v]) => (
                <div key={k as string}>
                  <dt className={`${type.eyebrow} mb-2`}>{k}</dt>
                  {(v as string[]).map((x) => (
                    <dd key={x}>{x}</dd>
                  ))}
                </div>
              ))}
            </dl>
          </Section>

          <Section id="at-a-glance" className={space.block}>
            <Head eyebrow="At a glance">What difference did we make?</Head>
            <div className={`${space.media} grid gap-4 md:grid-cols-3`}>
              {voices.map((v) => (
                <figure key={v.who} className="surface-gray flex flex-col p-6">
                  <Image src={`${IMG}/${v.img}`} alt="" width={v.w} height={v.h} className="h-20 w-auto self-start" />
                  <div aria-hidden className="mt-5 h-px bg-black/15" />
                  <blockquote className="mt-5 type-body-xs text-[#1e1e1e]">{v.quote}</blockquote>
                  <figcaption className="mt-auto pt-5 type-body-xs text-[#3d3d3d]">— {v.who}</figcaption>
                </figure>
              ))}
            </div>
          </Section>

          <Section id="preview">
            <Head eyebrow="Sneak peek" />
            <div className="mt-5">
              <Preview />
            </div>
          </Section>

          <Section id="problem">
            <Head eyebrow="The problem">45% of reported trial cancellations were attributed to insufficient student usage</Head>
            <P>I began investigating the student experience, reviewing customer support tickets and internal Slack feedback. Similar concerns emerged from schools, particularly around the learning experience of pupils with SEND.</P>
            <Question>A feature designed to motivate students was sometimes discouraging them</Question>
            <ProblemVenn />
          </Section>

          <Section id="goal">
            <Head eyebrow="The goal">Make the gauge easier to understand and help students feel motivated to reach their learning targets</Head>
          </Section>

          <Section id="competitive-analysis">
            <Head eyebrow="Competitive analysis">How do other products encourage users to return regularly?</Head>
            <P>I explored habit-forming apps, games and educational platforms, but not every successful pattern was appropriate for EdTech. Streak rewards tied to increased usage could create unnecessary pressure and encourage excessive practice.</P>
            <CompetitiveAnalysis />
            <Question>The biggest challenge was rewarding consistency without making the experience addictive</Question>
            <P>Rather than relying solely on external rewards, I wanted to explore ways to build intrinsic motivation by helping students recognize their own progress and feel proud of their achievements.</P>
          </Section>

          <Section id="explorations">
            <Head eyebrow="Explorations">Exploring 60+ design variations through rapid AI prototyping</Head>
            <P>With Claude Code and Figma AI, I was able to quickly explore and prototype different visual indicators, interactions and reward mechanics. Some ideas showed promise, others challenged my assumptions about what motivates students. Each exploration helped me narrow down what worked best for students, the business and our technical constraints.</P>
            <Explorations />
          </Section>

          <div className={`${space.section} flex items-center gap-6`} role="separator" aria-label="Key design decisions">
            <span className="h-px flex-1 bg-black/15" />
            <span className="type-h3 text-[#1e1e1e]">Key design decisions</span>
            <span className="h-px flex-1 bg-black/15" />
          </div>

          <Section id="decision-1" className="mt-20 md:mt-[100px]">
            <Head eyebrow="Key design decision 1">Making the target feel achievable</Head>
            <P>Analysis of student engagement data revealed that 34–38% of active school pupils finished the week below their personal targets, and those who consistently remained in the red zone were more likely to disengage.</P>
            <Quote className={space.media} who="Teacher">I support students with complex SEND who are not able to consistently access the programme, and always being in the red zone is really off putting to them</Quote>
            <Question>How might we communicate progress in a way that feels encouraging and makes reaching the green zone feel achievable?</Question>
            <div className={space.media}>
              <Tabs
                label="Designs for an achievable target"
                tabs={[
                  { name: "Final Designs", content: <AchievableFinal /> },
                  { name: "Iteration 2", content: <AchievablePath /> },
                  { name: "Iteration 1", content: <AchievableThresholds /> },
                ]}
              />
            </div>
          </Section>

          <Section id="decision-2">
            <Head eyebrow="Key design decision 2">Clarifying the 7 day rolling target</Head>
            <P>Students perceive the red overusage zone as another milestone to achieve and struggled to understand why target progress decreases despite consistent learning.</P>
            {/* Staggered on the six-column grid: columns 1–4, then 3–6. */}
            <div className={`${space.media} grid gap-4 md:grid-cols-6`}>
              <Quote className="md:col-span-4" who="Parent">Your doodle maths-ometre never goes in the red!!!!!! He does 10 times the amount of weekly stars the school recommends. It has ruined our holidays when he cannot access it.</Quote>
              <Quote className="md:col-span-4 md:col-start-3" who="Educational Consultant, DoodleLearning">I don&apos;t really know how to describe the green zone… I don&apos;t really know the language to use or why or how it&apos;s been chosen.</Quote>
            </div>
            <P className={space.media}>And through conversations with internal teams, I learnt that even they sometimes found it challenging to explain how the Target Gauge works and how students reach the green zone.</P>
            <Question>How might we simplify how we communicate the underlying mechanic and reassure them that their earned stars are never lost?</Question>
            <div className={space.media}>
              <Tabs
                label="Designs for the rolling target"
                tabs={[
                  { name: "Final Design", content: <RollingFinal /> },
                  { name: "Iteration 1", content: <RollingIteration /> },
                ]}
              />
            </div>
          </Section>

          <Section id="decision-3">
            <Head eyebrow="Key design decision 3">Encourage engagement without encouraging overusage</Head>
            <P>The rolling target causes sharper drops in progress after one long session, which can discourage students despite their efforts and make them less likely to return. The existing gauge did not communicate the benefits of consistent learning.</P>
            <LearnersChart />
            <Question>How might we reward consistency rather than volume, encouraging students to develop sustainable learning habits?</Question>
            <div className={space.media}>
              <ConsistencyFinal />
            </div>
          </Section>

          <Section id="wrap">
            <Head eyebrow="That’s a wrap">The V1 redesign was handed off with an interactive prototype built using Claude Code, design specifications and a user testing plan</Head>
            <P>Implementation was deferred due to the ongoing platform migration, with an expected launch in Q2 2027.</P>
            <figure className={space.media}>
              <BeforeAfter
                block={toggle}
                startAfter
                figures={{
                  before: (
                    <div className={`${surface.panel} flex aspect-[326/250] items-center justify-center md:aspect-[1008/473]`}>
                      <Image src={`${IMG}/before-screen.png`} alt="Before: the old target dialog with a round gauge, star stats and a streak card" width={1100} height={798} sizes="(min-width: 768px) 500px, 70vw" className="h-[84%] w-auto" />
                    </div>
                  ),
                  after: (
                    <div className="relative flex aspect-[326/250] items-center justify-center overflow-hidden rounded-[8px] md:aspect-[1008/473]">
                      <Glow />
                      <div className="z-[1] aspect-[1168/806] h-[58%] md:h-[80%]">
                        <PrototypeVideo inCard className="h-full" />
                      </div>
                    </div>
                  ),
                }}
              />
              <Caption>The target gauge before and after the redesign</Caption>
            </figure>

            <div className={space.block}>
              <p className={type.eyebrow}>What would success look like?</p>
              <div className="mt-5 grid gap-4 md:grid-cols-3">
                {success.map((s) => (
                  <div key={s.label} className="surface-gray flex flex-col items-center px-4 py-8 text-center md:py-10">
                    <svg aria-hidden width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#006fc9" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round">{s.icon}</svg>
                    <p className={`${type.subheading} mt-5 text-balance`}>{s.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </Section>

          <Section id="next-steps" className={space.block}>
            <Head eyebrow="If I had more time, I’d" />
            {[
              ["Validate the redesign with students", "Evaluate whether students, including pupils with SEND, can better understand their progress & find the experience more encouraging."],
              ["Simplify Doodle’s motivation system", "The Target Gauge was only the first step in improving the student experience. I would explore how targets, rewards and streaks could be simplified to encourage engagement without overwhelming students, and rethink streak savers to protect their sense of progress."],
            ].map(([title, body], i) => (
              <div key={title} className={i === 0 ? "mt-5" : "mt-8"}>
                <p className={`${type.caption} text-[#6e6e6e]`}>{String(i + 1).padStart(2, "0")}</p>
                <h3 className={`${type.subheading} mt-2`}>{title}</h3>
                <P className="mt-2">{body}</P>
              </div>
            ))}
          </Section>

          <Section id="reflections" className={space.block}>
            <Head eyebrow="Reflections" />
            {reflections.map((r, i) => (
              <div key={r.title} className={i === 0 ? "mt-5" : "mt-8"}>
                <p className={`${type.caption} text-[#6e6e6e]`}>{String(i + 1).padStart(2, "0")}</p>
                <h3 className={`${type.subheading} mt-2`}>{r.title}</h3>
                <P className="mt-2">{r.body}</P>
                <figure className={space.media}>
                  <div className={`${surface.panel} flex items-center justify-center px-6 py-10 md:aspect-[1008/339] md:py-0`}>
                    <Image src={`${IMG}/reflections/${r.img.src}`} alt={r.img.alt} width={r.img.width} height={r.img.height} sizes={`${r.img.w}px`} className="h-auto w-full" style={{ maxWidth: r.img.w }} />
                  </div>
                  {r.caption && <Caption>{r.caption}</Caption>}
                </figure>
              </div>
            ))}
          </Section>
        </div>

        <NextStory current="targetgauge" />
      </main>
    </HomeFooter>
  );
}
