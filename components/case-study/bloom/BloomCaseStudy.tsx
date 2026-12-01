import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import BloomIcon, { type BloomIconName } from "@/components/icons/BloomIcons";
import ContactFooter from "@/components/layout/ContactFooter";
import SideNav from "@/components/case-study/SideNav";
import {
  audit,
  behaviours,
  D,
  img,
  iterations,
  meta,
  nav,
  nextSteps,
  paths,
  personas,
  principles,
  reflections,
  screenRules,
  stats,
  stop,
  tldr,
  type BloomImg,
} from "@/content/case-studies/bloom";
import { layout, space, type } from "./tokens";

/* ── Primitives ─────────────────────────────────────────────────────────────────────────────────────────────────
   Every section is built from these, so type and spacing come from tokens.ts and never drift. */

const Html = ({ html, className = "" }: { html: string; className?: string }) => (
  <p className={className} dangerouslySetInnerHTML={{ __html: html }} />
);

function Section({ id, eyebrow, icon, title, children, className = "" }: { id: string; eyebrow: string; icon?: BloomIconName; title: string; children?: ReactNode; className?: string }) {
  const headingId = `cs-${id}-title`;
  return (
    <section id={`cs-${id}`} aria-labelledby={headingId} className={`scroll-mt-[80px] ${space.section} ${className}`}>
      <div className={layout.prose}>
        <p className={`${type.eyebrow} flex items-center gap-2 text-[#0d6b76]`}>
          {icon && <BloomIcon name={icon} size={22} className="text-[#111111]" />}
          {eyebrow}
        </p>
        <h2 id={headingId} className={`${type.title} ${space.eyebrowToTitle}`}>
          {title}
        </h2>
      </div>
      {children}
    </section>
  );
}

function Prose({ children }: { children: ReactNode }) {
  return <div className={`${layout.prose} ${space.titleToBody} ${space.stack}`}>{children}</div>;
}

function Figure({ i, caption, sizes = "(min-width: 1056px) 1008px, 100vw", className = "", panel = true, priority = false }: { i: BloomImg; caption?: string; sizes?: string; className?: string; panel?: boolean; priority?: boolean }) {
  return (
    <figure className={className}>
      <div className={`overflow-hidden ${layout.radius} ${panel ? "bg-[#f6f4ef]" : ""}`}>
        <Image src={i.src} alt={i.alt} width={i.w} height={i.h} sizes={sizes} priority={priority} className="h-auto w-full" draggable={false} />
      </div>
      {caption && <figcaption className={`${type.caption} ${space.mediaToCaption}`} dangerouslySetInnerHTML={{ __html: caption }} />}
    </figure>
  );
}

function IconCard({ icon, title, children, tone = "warm" }: { icon: BloomIconName; title: string; children: ReactNode; tone?: "warm" | "teal" }) {
  return (
    <div className={`${layout.radius} ${space.cardPad} ${tone === "teal" ? "bg-[#e6f4f5]" : "bg-[#f6f4ef]"}`}>
      <BloomIcon name={icon} size={48} className="text-[#111111]" tint={tone === "teal" ? "#ffffff" : "#cdeef3"} />
      <h3 className={`${type.subtitle} mt-4`}>{title}</h3>
      <div className={`${type.small} mt-2`}>{children}</div>
    </div>
  );
}

/* Decorative chips floating around the charm in the hero, echoing the overlays in the concept film. */
const heroChips: { text: string; icon: BloomIconName; pos: string }[] = [
  { text: "Can we talk?", icon: "chat", pos: "left-[6%] top-[22%]" },
  { text: "Seen 2:14 AM", icon: "moon", pos: "right-[7%] top-[16%]" },
  { text: "Memory from a year ago", icon: "memory", pos: "left-[9%] bottom-[18%]" },
  { text: "Online now", icon: "pin", pos: "right-[10%] bottom-[24%]" },
];

/* ── Page ───────────────────────────────────────────────────────────────────────────────────────────────────── */

export default function BloomCaseStudy() {
  return (
    <main className="bg-white">
      <SideNav sections={nav.map((n) => ({ ...n, block: 0 }))} />

      {/* Hero: purely visual; the title and summary follow in the overview, as on the other case studies. */}
      <section aria-label="Bloom" className="relative h-[clamp(420px,52vw,700px)] w-full overflow-hidden bg-[linear-gradient(160deg,#eef8f8_0%,#cfeef1_45%,#9fd9e0_100%)]">
        <Image src={`${D}/lilies.jpg`} alt="" fill sizes="100vw" priority className="object-cover opacity-20 mix-blend-multiply" />
        <div aria-hidden className="absolute inset-0">
          {heroChips.map((c) => (
            <span
              key={c.text}
              className={`absolute hidden items-center gap-2 rounded-full bg-white/85 py-2 pl-2 pr-4 font-body text-[15px] font-medium text-[#111111] shadow-[0_8px_24px_rgba(7,26,31,0.12)] backdrop-blur md:flex ${c.pos}`}
            >
              <BloomIcon name={c.icon} size={26} className="text-[#111111]" />
              {c.text}
            </span>
          ))}
        </div>
        <div className="absolute left-1/2 top-1/2 w-[clamp(240px,34vw,440px)] -translate-x-1/2 -translate-y-1/2 drop-shadow-[0_30px_50px_rgba(7,26,31,0.35)]">
          <Image
            src={`${D}/charm-prompt.png`}
            alt="Bloom's round screen asking “What made you reach out?”, with the Bloom character peeking over a Pick What Fits button"
            width={1016}
            height={1016}
            sizes="440px"
            priority
            className="h-auto w-full [clip-path:circle(43.2%_at_50%_47.4%)]"
          />
        </div>
      </section>

      <div className={layout.page}>
        {/* Overview */}
        <section id="cs-overview" aria-labelledby="cs-overview-title" className="scroll-mt-[80px] pt-16 md:pt-24">
          <div className="grid gap-12 md:grid-cols-[minmax(0,1fr)_280px] md:gap-16">
            <div>
              <p className={`${type.eyebrow} flex items-center gap-2 text-[#0d6b76]`}>
                <BloomIcon name="bloom" size={22} className="text-[#111111]" />
                Bloom · Concept product
              </p>
              <h1 id="cs-overview-title" className={`${type.display} ${space.eyebrowToTitle} text-[#111111]`}>
                A little space. <span className="text-[#0d6b76]">A little more you.</span>
              </h1>
              <p className={`${type.lead} mt-6 max-w-[640px] text-[#3d3d3d]`}>
                A tiny companion that steps in when heartbreak makes you reach for your phone, and helps you pause, breathe and choose for yourself.
              </p>
              <Prose>
                <Html
                  className={type.body}
                  html="After a breakup, the person you're trying to move on from is still one tap away. Old photos resurface, streaks ask to be kept alive, and a pin shows where they are tonight. <b>The urge to reach out is rarely a decision. It's a reflex.</b>"
                />
                <Html
                  className={type.body}
                  html="I designed Bloom, a round-screen charm with a character inside, to turn that reflex into a moment of choice. Built on the STOP mindfulness practice, it helps people <b>pause, notice what they're really reaching for, and pick what fits</b>, without ever telling them what to do."
                />
              </Prose>
              <a
                href="#cs-meet-bloom"
                className="mt-8 inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#0d6b76] px-5 font-body text-[16px] font-semibold text-white transition-colors hover:bg-[#0a5560] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0d6b76]"
              >
                Jump to the solution
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden>
                  <path d="M8 3v10M3.5 8.5L8 13l4.5-4.5" />
                </svg>
              </a>
            </div>
            <dl className="grid content-start gap-6 sm:grid-cols-2 md:grid-cols-1 md:pt-10">
              {meta.map((m) => (
                <div key={m.label} className="flex gap-3">
                  <BloomIcon name={m.icon} size={28} className="mt-[2px] text-[#111111]" />
                  <div>
                    <dt className={`${type.eyebrow} text-[#5c5c5c]`}>{m.label}</dt>
                    <dd className={`${type.small} mt-1`}>
                      {m.lines.map((l) => (
                        <span key={l} className="block">
                          {l}
                        </span>
                      ))}
                    </dd>
                  </div>
                </div>
              ))}
            </dl>
          </div>

          {/* TL;DR */}
          <h2 className="sr-only">Summary</h2>
          <div className={`mt-16 grid md:mt-20 md:grid-cols-3 ${space.gutter}`}>
            {tldr.map((t) => (
              <IconCard key={t.label} icon={t.icon} title={t.label} tone="teal">
                {t.body}
              </IconCard>
            ))}
          </div>
        </section>

        {/* Problem */}
        <Section id="problem" eyebrow="The problem" icon="heartMend" title="Technology makes staying connected easier, but letting go harder">
          <Prose>
            <p className={type.body}>
              Heartbreak is common, and it hurts more than we tend to admit. But the moments that set people back are small and digital: a message read at 2 a.m., a streak about to expire, a memory that pops up uninvited.
            </p>
          </Prose>
          <div className={`${space.textToMedia} grid md:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)] ${space.gutter}`}>
            <div className={`grid ${space.gutter}`}>
              {stats.map((s) => (
                <div key={s.n} className={`${layout.radius} ${space.cardPad} bg-[#e6f4f5]`}>
                  <p className={`${type.stat} text-[#0d6b76]`}>{s.n}</p>
                  <p className={`${type.small} mt-3`}>{s.label}</p>
                </div>
              ))}
            </div>
            <Figure
              i={img("letting-go.jpg", 2000, 1333, "A woman holding a small yellow flower while another person's hand reaches across the frame")}
              caption="Letting go is rarely one moment. It's hundreds of small ones."
              sizes="(min-width: 768px) 580px, 100vw"
              panel={false}
            />
          </div>
        </Section>

        {/* People */}
        <Section id="people" eyebrow="Research" icon="people" title="Five affective personas, one shared moment">
          <Prose>
            <Html
              className={type.body}
              html="I built affective personas around how people <i>feel</i> after a relationship ends, not just who they are: Maya, Alex, Jordan, Sam and Taylor. Their stories differ, but they share one fragile moment, <b>the late-night urge to check, scroll or text, when emotion moves faster than judgment.</b>"
            />
          </Prose>
          <ul className={`${space.textToMedia} flex flex-wrap gap-3`} aria-label="Coping behaviours shared across personas">
            {behaviours.map((b) => (
              <li key={b.label} className="flex items-center gap-2 rounded-full bg-[#f6f4ef] py-2 pl-2 pr-4 font-body text-[15px] font-medium text-[#111111]">
                <BloomIcon name={b.icon} size={26} className="text-[#111111]" />
                {b.label}
              </li>
            ))}
          </ul>
          <div className={`mt-8 grid md:grid-cols-2 ${space.gutter}`}>
            {personas.map((p) => (
              <Figure
                key={p.name}
                i={p.image}
                caption={`<b>${p.name}</b> · ${p.context} · “${p.quote}”`}
                sizes="(min-width: 768px) 520px, 100vw"
              />
            ))}
          </div>
        </Section>

        {/* Audit */}
        <Section id="audit" eyebrow="Audit" icon="observe" title="The apps we use every day weren't designed for goodbyes">
          <Prose>
            <p className={type.body}>
              I audited Snapchat, where many of these moments happen, and found three features that assume every connection is a happy one. For each, I sketched a small change that gives people distance without forcing a final decision.
            </p>
          </Prose>
          <ol className={`${space.textToMedia} grid md:grid-cols-3 ${space.gutter}`}>
            {audit.map((a) => (
              <li key={a.title} className={`${layout.radius} flex flex-col bg-[#f6f4ef] p-6 md:p-8`}>
                <div className="mx-auto w-[min(220px,70%)] overflow-hidden rounded-[22px] shadow-[0_12px_30px_rgba(0,0,0,0.12)]">
                  <Image src={a.image.src} alt={a.image.alt} width={a.image.w} height={a.image.h} sizes="220px" className="h-auto w-full" />
                </div>
                <h3 className={`${type.subtitle} mt-6 flex items-center gap-2`}>
                  <BloomIcon name={a.icon} size={30} className="text-[#111111]" />
                  {a.title}
                </h3>
                <p className={`${type.small} mt-2`}>{a.problem}</p>
                <p className={`${type.small} mt-4 border-t border-[#dcd8cc] pt-4`}>
                  <span className="font-semibold text-[#0d6b76]">Idea: </span>
                  {a.idea}
                </p>
              </li>
            ))}
          </ol>

          <div className={`mt-16 grid items-start md:mt-20 md:grid-cols-2 ${space.gutter}`}>
            <div className={layout.prose}>
              <h3 className={type.subtitle}>And the alternatives miss the moment</h3>
              <p className={`${type.body} mt-4`}>
                An AI chat can listen, but it waits to be opened and asks you to find the words. Blocker apps stop the action, but not the feeling underneath it.{" "}
                <b className="font-semibold text-[#111111]">Nothing met people in the moment of the urge, with warmth, and then got out of the way.</b>
              </p>
            </div>
            <div className={`grid grid-cols-2 ${space.gutter}`}>
              <Figure i={img("ai-chat.jpg", 1200, 1200, "A blank AI chat input that says Message ChatGPT")} caption="AI chat waits to be opened." sizes="260px" panel={false} />
              <Figure i={img("blocker-app.jpg", 735, 833, "A screen-time app with cartoon blob characters and the line It's not a blocker")} caption="Blockers stop the action, not the feeling." sizes="260px" panel={false} />
            </div>
          </div>
        </Section>

        {/* Principles */}
        <section id="cs-principles" aria-labelledby="cs-principles-title" className={`scroll-mt-[80px] ${space.section}`}>
          <div className={`${layout.radius} bg-[#e6f4f5] px-6 py-12 text-center md:px-16 md:py-20`}>
            <p className={`${type.eyebrow} text-[#0d6b76]`}>How might we</p>
            <p className={`${type.quote} mx-auto mt-4 max-w-[820px] text-[#111111]`}>
              …create a little space between the urge and the decision, so people can choose for themselves?
            </p>
          </div>
          <h2 id="cs-principles-title" className={`${type.title} mt-16 md:mt-20`}>
            Four principles guided every screen
          </h2>
          <div className={`mt-8 grid sm:grid-cols-2 lg:grid-cols-4 ${space.gutter}`}>
            {principles.map((p) => (
              <IconCard key={p.title} icon={p.icon} title={p.title}>
                {p.body}
              </IconCard>
            ))}
          </div>
        </section>

        {/* Meet Bloom */}
        <Section id="meet-bloom" eyebrow="The solution" icon="bloom" title="Meet Bloom, a small friend for big feelings">
          <Prose>
            <Html
              className={type.body}
              html="Bloom lives on a small round screen you keep close. When the urge hits, <b>you tap Bloom</b>. It wakes up, takes you through a short pause based on STOP, a mindfulness practice for difficult moments, and then hands the decision back to you."
            />
          </Prose>
          <ol className={`${space.textToMedia} grid sm:grid-cols-2 lg:grid-cols-4 ${space.gutter}`} aria-label="The STOP practice">
            {stop.map((s) => (
              <li key={s.letter} className={`${layout.radius} relative overflow-hidden bg-[#071a1f] p-6 md:p-8`}>
                <span aria-hidden className="pointer-events-none absolute -right-2 -top-6 font-display text-[120px] leading-none text-[#9be7f1]/10">
                  {s.letter}
                </span>
                <BloomIcon name={s.icon} size={48} className="text-[#9be7f1]" tint="#123740" accent="#f37aa6" fill="#0b252b" />
                <h3 className="mt-4 font-body text-[19px] font-semibold leading-[1.35] text-white md:text-[22px]">
                  <span className="text-[#9be7f1]">{s.letter}</span> · {s.title}
                </h3>
                <p className="mt-2 font-body text-[15px] leading-[1.55] text-[#c9dde0] md:text-[16px]">{s.body}</p>
              </li>
            ))}
          </ol>
          <Figure
            className="mt-8"
            i={img("stop-journey.png", 1819, 2000, "A grid of 25 round screens showing Bloom, a fuzzy cyan character with pink limbs, across the STOP journey: greeting, idle, hopping, winking, pausing, breathing in and out, listening to questions, offering choices and resting")}
            caption="Bloom across the STOP journey: 25 states, from a sleepy hello to “I'll be here.”"
          />
        </Section>

        {/* Round screen */}
        <Section id="round-screen" eyebrow="Interaction design" icon="grid" title="Designing for a 412 px circle">
          <Prose>
            <p className={type.body}>
              A round screen loses its corners, and a person in a hard moment loses patience. I set strict layout rules, borrowing from watchOS and Wear OS, so every screen asks one thing and is easy to answer.
            </p>
          </Prose>
          <div className={`${space.textToMedia} grid items-center md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] ${space.gutter}`}>
            <ul className="space-y-4">
              {screenRules.map((r) => (
                <li key={r.rule} className={`flex items-start gap-4 ${layout.radius} bg-[#f6f4ef] p-4 md:p-5`}>
                  <BloomIcon name={r.icon} size={32} className="text-[#111111]" />
                  <span className={`${type.small} pt-1`}>{r.rule}</span>
                </li>
              ))}
            </ul>
            <Figure
              i={img("three-paths.png", 1172, 858, "Round screen asking What would you like to do? with three equal buttons: Having second thoughts, Need to clear my head, Looking for a distraction")}
              caption="Three paths, one button style, so Bloom never nudges toward one."
              sizes="(min-width: 768px) 520px, 100vw"
            />
          </div>
        </Section>

        {/* Flows */}
        <Section id="flows" eyebrow="The flows" icon="paths" title="From the urge to a choice that's yours">
          <Prose>
            <p className={type.body}>
              Tap Bloom, breathe if you want to, answer up to two gentle prompts, then choose. Each path ends with an optional check-in, so Bloom can learn what helps without keeping score.
            </p>
          </Prose>
          <Figure
            className={space.textToMedia}
            i={img("user-flow.png", 1230, 637, "User flow map. Urge to text leads to Tap Bloom, optional Breathe, two Talk prompts, then You choose. From there: Reach out leads to a check-in; Wait a little leads to What did you do instead; Do something else leads to activity suggestions. Double-tapping Bloom opens Patterns, and kept insights shape the next urge.")}
            caption="The full map: three choices after the pause, plus patterns Bloom can share when asked."
          />

          <div className="mt-16 md:mt-20">
            <h3 className={`${type.subtitle} flex items-center gap-2`}>
              <BloomIcon name="breath" size={30} className="text-[#111111]" />
              First, a pause
            </h3>
            <p className={`${type.body} mt-2 ${layout.prose}`}>Bloom wakes with two equal options. Breathing grows and shrinks with Bloom, and can be skipped with one tap.</p>
            <Figure
              className="mt-6"
              i={img("flow-pause.png", 2400, 493, "Five round screens: How would you like to start? with Breathe and Talk, Let's take a moment to settle in, Breathe in, And out, and Take your time")}
            />
          </div>

          {paths.map((p) => (
            <div key={p.title} className={`mt-16 md:mt-20 ${p.tall ? "grid gap-8 md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] md:gap-12" : ""}`}>
              <div className={p.tall ? "md:sticky md:top-24 md:self-start" : ""}>
                <p className={`${type.eyebrow} text-[#5c5c5c]`}>{p.label}</p>
                <h3 className={`${type.subtitle} mt-2 flex items-center gap-2`}>
                  <BloomIcon name={p.icon} size={30} className="text-[#111111]" />
                  {p.title}
                </h3>
                <p className={`${type.body} mt-2 ${layout.prose}`}>{p.body}</p>
              </div>
              <Figure className={p.tall ? "" : "mt-6"} i={p.image} sizes={p.tall ? "(min-width: 768px) 620px, 100vw" : undefined} />
            </div>
          ))}
        </Section>

        {/* Patterns */}
        <Section id="patterns" eyebrow="Awareness over time" icon="lattice" title="Noticing patterns, only with permission">
          <Prose>
            <Html
              className={type.body}
              html="After a few reflections, Bloom can show what has come up: a lattice of light settles into one circle per trigger, like <i>Old photos, came up 3 times, mostly late at night</i>. Nothing is kept without a yes."
            />
            <Html
              className={type.body}
              html="When the same trigger returns, <b>Bloom offers what helped last time</b>, and if someone still wants to reach out, gently reminds them how that felt before. It never suggests hiding or deleting anything."
            />
          </Prose>
          <Figure
            className={space.textToMedia}
            i={img("flow-awareness.png", 2400, 558, "Five round screens: a lattice of dots, pastel circles for each trigger, a circle swelling when tapped, an orange circle reading Old photos, came up 3 times mostly late at night, and a purple circle reading Quiet evenings")}
            caption="Patterns: one circle per thing, tap to open, swipe to move between them."
          />
          <Figure
            className="mt-8"
            i={img("flow-next-urge.png", 2400, 1068, "Eleven round screens for the next urge: picking what reminded you, Bloom recognising old photos, suggesting a short walk that helped last time, and recalling that reaching out felt unsettling, with Reach Out and Wait a Little as equal choices")}
            caption="The next urge: Bloom remembers what helped, and lets the person decide again."
          />
        </Section>

        {/* Iterations */}
        <Section id="iterations" eyebrow="Iterations" icon="bulb" title="What changed along the way">
          <Prose>
            <p className={type.body}>Watching people try early versions showed where Bloom was asking for too much effort, or not explaining itself.</p>
          </Prose>
          <Figure
            className={space.textToMedia}
            i={img("iteration-early-prompts.png", 940, 480, "Two early round screens: What's on your mind? with a Pick What Fits button, and What made you reach out? with an arc picker, mic and Select")}
            caption="Early prompts: a button stood between the question and its answers."
            sizes="(min-width: 768px) 760px, 100vw"
          />
          <ul className={`mt-8 grid md:grid-cols-3 ${space.gutter}`}>
            {iterations.map((it) => (
              <li key={it.before} className={`${layout.radius} ${space.cardPad} bg-[#f6f4ef]`}>
                <BloomIcon name={it.icon} size={48} className="text-[#111111]" />
                <p className={`${type.eyebrow} mt-4 text-[#5c5c5c]`}>What I saw</p>
                <p className={`${type.small} mt-1`}>{it.before}</p>
                <p className={`${type.eyebrow} mt-4 text-[#0d6b76]`}>What changed</p>
                <p className={`${type.small} mt-1`}>{it.after}</p>
              </li>
            ))}
          </ul>
          <div className={`mt-16 grid items-start md:mt-20 md:grid-cols-2 ${space.gutter}`}>
            <div>
              <h3 className={`${type.subtitle} flex items-center gap-2`}>
                <BloomIcon name="tap" size={30} className="text-[#111111]" />
                A hello, a tap, a little space
              </h3>
              <p className={`${type.body} mt-2`}>
                The first meeting now teaches Bloom by doing: a small hello, one tap, a first guided pause, and a gentle goodbye. It takes about a minute, plus as long as the person wants to reflect.
              </p>
              <h3 className={`${type.subtitle} mt-10 flex items-center gap-2`}>
                <BloomIcon name="sparkle" size={30} className="text-[#111111]" />
                Testing personality, not just usability
              </h3>
              <p className={`${type.body} mt-2`}>
                Bloom only works if it feels like a friend. I built a web prototype people could try remotely, then asked them to rate whether Bloom had a distinct personality and which moment felt most like Bloom.
              </p>
            </div>
            <div className={`grid grid-cols-2 ${space.gutter}`}>
              <Figure
                i={img("intro-storyboard.png", 1350, 2000, "Storyboard for Bloom's first meeting in twelve frames: a small hello, who Bloom is, what Bloom does, your first tap, then stop, breathe in, breathe out, observe, choose, a small next step, a gentle close, and back to your day")}
                caption="Onboarding storyboard."
                sizes="(min-width: 768px) 260px, 50vw"
              />
              <Figure
                i={img("personality-tester.png", 1432, 2400, "Grid of web prototype screens on a cream background, with Bloom on a dark card and headings like Hi, I'm Bloom, Breathe with me, What would help now? and How did Bloom feel?")}
                caption="Web personality prototype."
                sizes="(min-width: 768px) 260px, 50vw"
              />
            </div>
          </div>
        </Section>

        {/* Film */}
        <Section id="film" eyebrow="Concept film" icon="film" title="Introducing Bloom">
          <Prose>
            <p className={type.body}>A one-minute film that moves from the scale of heartbreak to Bloom’s first hello, and shows the product doing what it does best: making a little space.</p>
          </Prose>
          <figure className={space.textToMedia}>
            <div className={`overflow-hidden ${layout.radius} bg-[#071a1f]`}>
              {/* Controls instead of autoplay: the film has sound, and people should choose when motion starts. */}
              <video src="/videos/case-studies/bloom/bloom-film.mp4" poster={`${D}/film-poster.jpg`} controls preload="none" playsInline className="block aspect-video h-auto w-full" aria-describedby="cs-film-caption">
                Your browser can’t play this video.
              </video>
            </div>
            <figcaption id="cs-film-caption" className={`${type.caption} ${space.mediaToCaption}`}>
              Concept film, 1 min: the scale of heartbreak → introducing Bloom → the product → reflection. Contains sound.
            </figcaption>
          </figure>
        </Section>

        {/* Reflections */}
        <Section id="reflections" eyebrow="Reflections" icon="heartMend" title="What Bloom taught me">
          <div className={`${space.textToMedia} grid md:grid-cols-3 ${space.gutter}`}>
            {reflections.map((r) => (
              <IconCard key={r.title} icon={r.icon} title={r.title}>
                {r.body}
              </IconCard>
            ))}
          </div>
          <div className={`mt-12 ${layout.prose}`}>
            <h3 className={type.subtitle}>What’s next</h3>
            <ul className={`${type.body} mt-4 space-y-3`}>
              {nextSteps.map((n) => (
                <li key={n} className="flex gap-3">
                  <BloomIcon name="leaf" size={24} className="mt-[3px] text-[#111111]" />
                  <span>{n}</span>
                </li>
              ))}
            </ul>
          </div>
        </Section>
      </div>

      {/* Next story */}
      <section aria-labelledby="cs-next-title" className="mx-auto mt-24 flex flex-col items-center px-5 md:mt-36">
        <h2 id="cs-next-title" className={`${type.subtitle} text-center`}>
          Psst, you&apos;ve reached the end…how about another story?
        </h2>
        <Link href="/soakmaster" className="group mt-8 block w-full max-w-[555px] rounded-[16px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0d6b76] md:mt-9">
          <div className="overflow-hidden rounded-[16px]">
            <Image src="/images/case-studies/saciva/next-story.png" alt="" width={1600} height={821} sizes="555px" className="h-auto w-full transition-transform duration-500 group-hover:scale-[1.02] motion-reduce:transition-none" />
          </div>
          <p className="mt-3 font-body text-[16px] font-semibold leading-[1.4] text-[#111111]">Driving team productivity with a dashboard that cut soak test time by 81%</p>
          <p className={`${type.caption} mt-1`}>Product Strategy · Enterprise Product</p>
        </Link>
      </section>
      <ContactFooter />
    </main>
  );
}
