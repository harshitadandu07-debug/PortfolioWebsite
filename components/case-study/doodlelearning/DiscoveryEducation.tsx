import Image from "next/image";
import { La_Belle_Aurore } from "next/font/google";
import ContactFooter from "@/components/layout/ContactFooter";
import Fit from "@/components/ui/Fit";
import type { Block } from "@/content/case-studies/types";
import legacy from "@/content/case-studies/doodlelearning";
import Blocks from "../Blocks";
import NextStory from "../NextStory";
import RailSideNav from "../RailSideNav";
import CardCompare from "./CardCompare";
import FlowDiagram from "./FlowDiagram";
import PrototypeDemo from "./PrototypeDemo";
import QuoteMoment from "./QuoteMoment";
import { phase, space, surface, type } from "./tokens";

// Discovery Education case study, laid out from the Figma frame "Discovery Education — Case Study" (node 261:179)
// as a fluid 1008px column. The Before/After toggle (with the scroll-driven sign-up funnel) and the photo carousel
// are reused from the older canvas data in content/case-studies/doodlelearning.ts.

const handwriting = La_Belle_Aurore({ subsets: ["latin"], weight: "400" });

const IMG = "/images/case-studies/doodlelearning";

const nav = [
  { id: "overview", label: "Overview" },
  { id: "at-a-glance", label: "At a glance" },
  { id: "business-goal", label: "Business goal" },
  { id: "business-implication", label: "Business implication" },
  { id: "tldr", label: "TL;DR" },
  { id: "hypothesis", label: "Our hypothesis" },
  { id: "speaking-to-users", label: "Speaking to users" },
  { id: "solution-ideation", label: "Insights to experiments" },
  { id: "experiment-1", label: "Experiment 1" },
  { id: "experiment-2", label: "Experiment 2" },
  { id: "experiment-3", label: "Experiment 3" },
  { id: "experiment-4", label: "Experiment 4" },
  { id: "reflections", label: "Reflections" },
];

// The toggle keeps its artwork; its old captions are gone from the Figma frame, so they're dropped here.
const toggle = legacy.blocks.find((b) => b.kind === "toggle") as Extract<Block, { kind: "toggle" }>;
const art = (c: { type: string }) => c.type !== "text";
const beforeAfter: Block = {
  ...toggle,
  gap: 0,
  h: 616.4,
  states: {
    before: { ...toggle.states.before, children: toggle.states.before.children.filter(art) },
    after: { ...toggle.states.after, children: toggle.states.after.children.filter(art) },
  },
};
const carousel = legacy.blocks.find((b) => b.kind === "carousel")!;

// ── Building blocks ─────────────────────────────────────────────────────────────────────────────────────────────
// Every section is built from these, so headings, text, media and gaps follow the same scale (see ./tokens).

function Section({ id, children, className = space.section }: { id?: string; children: React.ReactNode; className?: string }) {
  return (
    <section id={id ? `cs-${id}` : undefined} className={`scroll-mt-[72px] ${className}`}>
      {children}
    </section>
  );
}

// Eyebrow label with the section's heading under it.
function Head({ eyebrow, children }: { eyebrow: string; children?: React.ReactNode }) {
  return (
    <>
      <p className={type.eyebrow}>{eyebrow}</p>
      {children && <h2 className={`${type.heading} ${space.eyebrow}`}>{children}</h2>}
    </>
  );
}

const P = ({ children, className = space.text }: { children: React.ReactNode; className?: string }) => <p className={`${type.body} ${className}`}>{children}</p>;

// Line icons, all 20px on a 24 grid with a 2px stroke.
const ICON = {
  check: "M8 12.5l2.5 2.5L16 9.5",
  cross: "M9 9l6 6M15 9l-6 6",
};
function Icon({ name, className = "" }: { name: keyof typeof ICON; className?: string }) {
  return (
    <svg aria-hidden width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className={`shrink-0 ${className}`}>
      <circle cx="12" cy="12" r="9" />
      <path d={ICON[name]} />
    </svg>
  );
}

// "What we tried" label: a red cross for the idea we set aside, a green check for the one we built.
function Verdict({ ok, children }: { ok: boolean; children: React.ReactNode }) {
  return (
    <h3 className={`${type.subheading} flex items-center gap-2.5 ${ok ? "text-[#2f6b1e]" : "text-[#6e211b]"}`}>
      <Icon name={ok ? "check" : "cross"} />
      <span className="text-[#1e1e1e]">{children}</span>
    </h3>
  );
}

function Quote({ insight, quote, who }: { insight?: string; quote: string; who: string }) {
  // No border: a soft frosted panel with a quote mark leading the text.
  return (
    <blockquote className="flex gap-4 rounded-[16px] bg-[#324cd5]/[0.05] px-5 py-6 backdrop-blur-md md:gap-5 md:px-8 md:py-7">
      <svg aria-hidden width="24" height="19" viewBox="0 0 28 22" className="mt-1 shrink-0 text-[#324cd5]/60">
        <path fill="currentColor" d="M0 22V13.2C0 9.6 .9 6.6 2.6 4.2 4.3 1.8 6.8.4 10 0l1.1 2.9C9.2 3.5 7.8 4.6 6.9 6.2 6 7.7 5.6 9.3 5.7 11H11v11H0Zm17 0V13.2c0-3.6.9-6.6 2.6-9C21.3 1.8 23.8.4 27 0l1 2.9c-1.9.6-3.3 1.7-4.2 3.3-.9 1.5-1.3 3.1-1.2 4.8H28v11H17Z" />
      </svg>
      <div className="font-body">
        {insight && <p className="text-[16px] font-semibold leading-[1.5] text-[#1e1e1e] md:text-[18px]">{insight}</p>}
        <p className={`text-[15px] italic leading-[1.6] text-[#3d3d3d] md:text-[16px] ${insight ? "mt-2" : ""}`}>
          “{quote}” <span className="not-italic text-[#6a6a6a]">— {who}</span>
        </p>
      </div>
    </blockquote>
  );
}

// Image, demo or placeholder with an optional caption, always the same distance from the text above.
function Media({ children, caption, className = space.media }: { children: React.ReactNode; caption?: React.ReactNode; className?: string }) {
  return (
    <figure className={className}>
      {children}
      {caption && <figcaption className={`${type.caption} ${space.caption} text-center`}>{caption}</figcaption>}
    </figure>
  );
}

// Empty grey panel standing in for artwork that hasn't been made yet (same size as in Figma).
function Placeholder({ children, h = 528 }: { children?: React.ReactNode; h?: number }) {
  return (
    <div className={`relative w-full ${surface.panel}`} style={{ aspectRatio: `1008/${h}` }}>
      {children}
    </div>
  );
}

// Results row: label, optional big number, what it measures. Same look for every experiment.
function Metrics({ items }: { items: { label: string; value?: string; note: string }[] }) {
  return (
    <div className={`grid gap-6 ${items.length === 3 ? "md:grid-cols-3" : "md:grid-cols-2"}`}>
      {items.map((m) => (
        <div key={m.label} className="rounded-[16px] bg-[#f6f6f6] px-6 py-6 md:px-8 md:py-7">
          <p className={type.eyebrow}>{m.label}</p>
          {m.value && <p className={`${type.stat} mt-4 text-[48px] md:text-[64px]`}>{m.value}</p>}
          <p className={`${type.subheading} ${m.value ? "mt-3" : "mt-4"}`}>{m.note}</p>
        </div>
      ))}
    </div>
  );
}

// The two funnel charts from the data analysis, overlapping as in Figma, with hand-drawn brackets pointing at the
// two takeaways. The chart exports carry small type, so on wide screens the composition breaks out of the text
// column (up to 1240px) to keep the chart labels readable; on phones the charts stack full width.
const FUNNEL = { w: 1240, h: 460, card: { w: 740, h: 247 } };
function FunnelCharts() {
  const charts = {
    activation: { src: `${IMG}/funnel-data/trial-activation.png`, w: 2172, h: 724, alt: "Chart: abandonment at each step of the sign-up funnel, ending at 62.5% at checkout" },
    conversion: { src: `${IMG}/funnel-data/trial-conversion.png`, w: 2170, h: 725, alt: "Chart: of everyone who started a trial, only 14.3% cancelled" },
  };
  const frame = "absolute overflow-hidden rounded-[16px] border border-black/10 bg-white shadow-[0_12px_32px_-16px_rgba(0,0,0,0.18)]";
  const { card } = FUNNEL;
  return (
    <>
      <div className={`${space.media} relative left-1/2 hidden w-[min(1240px,calc(100vw-48px))] -translate-x-1/2 md:block`}>
        <Fit w={FUNNEL.w} h={FUNNEL.h}>
          <div className="relative" style={{ width: FUNNEL.w, height: FUNNEL.h }}>
            <div className={frame} style={{ left: 500, top: 0, width: card.w, height: card.h }}>
              <Image src={charts.conversion.src} alt={charts.conversion.alt} fill sizes="740px" className="object-cover" />
            </div>
            <div className={frame} style={{ left: 210, top: 200, width: card.w, height: card.h }}>
              <Image src={charts.activation.src} alt={charts.activation.alt} fill sizes="740px" className="object-cover" />
            </div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`${IMG}/funnel-data/bracket-left.svg`} alt="" width={12} height={100} className="absolute -scale-y-100 rotate-180" style={{ left: 190, top: 212 }} />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`${IMG}/funnel-data/bracket-right.svg`} alt="" width={12} height={100} className="absolute" style={{ left: 964, top: 262 }} />
            <div className="absolute text-right" style={{ left: 0, top: 216, width: 178 }}>
              <p className={`${type.stat} text-[36px]`}>86.3%</p>
              <p className={`${type.small} mt-2 font-medium text-[#393f5e]`}>of interested visitors never started a free trial</p>
            </div>
            <div className="absolute" style={{ left: 988, top: 266, width: 252 }}>
              <p className={`${type.small} font-medium text-[#393f5e]`}>
                Only <span className={`${type.stat} text-[36px]`}>14.3%</span>
              </p>
              <p className={`${type.small} mt-2 font-medium text-[#393f5e]`}>cancelled their subscription after starting a trial</p>
            </div>
          </div>
        </Fit>
      </div>
      <div className={`${space.media} space-y-10 md:hidden`}>
        {[
          { c: charts.activation, n: "86.3%", t: "of interested visitors never started a free trial" },
          { c: charts.conversion, n: "Only 14.3%", t: "cancelled their subscription after starting a trial" },
        ].map(({ c, n, t }) => (
          <figure key={n}>
            <figcaption className="flex flex-wrap items-baseline gap-x-2">
              <span className={`${type.stat} text-[32px]`}>{n}</span>
              <span className={`${type.small} font-medium text-[#393f5e]`}>{t}</span>
            </figcaption>
            <div className="mt-4 overflow-hidden rounded-[16px] border border-black/10 bg-white">
              <Image src={c.src} alt={c.alt} width={c.w} height={c.h} sizes="100vw" className="h-auto w-full" />
            </div>
          </figure>
        ))}
      </div>
    </>
  );
}

// Experiment 2's screens (the trial lifecycle) aren't animated yet. The panel keeps Figma's notes as soft note
// cards (red for the problem, green for each change), leaving the middle free for the screens.
function TrialNotes() {
  const problem = "Although we communicated the price, parents had limited visibility into what would happen during the trial and how they could cancel.";
  const changes = [
    "We introduced a trial timeline to make the financial commitment predictable before parents entered their card details.",
    "We highlighted the existing reminder email to reassure parents who might worry about forgetting to cancel.",
    "We placed cancellation information directly below the CTA, addressing a potential concern right when parents were deciding whether to proceed.",
  ];
  return (
    <>
      <div className="hidden md:block">
        <Fit w={1008} h={528}>
          <div className={`relative h-[528px] w-[1008px] ${surface.panel}`}>
            <p className={`absolute w-[280px] ${type.small} ${surface.red}`} style={{ left: 32, top: 300 }}>
              {problem}
            </p>
            {changes.map((c, i) => (
              <p key={c} className={`absolute w-[300px] ${type.small} ${surface.green}`} style={{ left: 680, top: 24 + i * 162 }}>
                {c}
              </p>
            ))}
          </div>
        </Fit>
      </div>
      <div className="md:hidden">
        <Placeholder />
        <div className="mt-4 space-y-3">
          <p className={`${type.small} ${surface.red}`}>{problem}</p>
          {changes.map((c) => (
            <p key={c} className={`${type.small} ${surface.green}`}>
              {c}
            </p>
          ))}
        </div>
      </div>
    </>
  );
}

// A question that carries the story from one experiment into the next.
function Bridge({ children }: { children: React.ReactNode }) {
  return <p className={`${type.heading} ${space.section} text-[#324cd5]`}>{children}</p>;
}

function Flow({ after, steps, accountAt, caption }: { after: boolean; steps: { title: string; sub: string }[]; accountAt: number; caption: string }) {
  return (
    <figure>
      <p className={`${phase.label} ${after ? phase.after : phase.before} text-center`}>{after ? "After" : "Before"}</p>
      <div className="mx-auto mt-6 max-w-[658px]">
        <FlowDiagram accountAt={accountAt} steps={steps} />
      </div>
      <figcaption className={`${type.caption} ${space.caption} text-center`}>{caption}</figcaption>
    </figure>
  );
}

// The overview intro is a notch smaller than running text, so it reads as a summary rather than a wall.
const OVERVIEW = "md:!text-[16px]";

export default function DiscoveryEducation() {
  return (
    <main className="bg-white">
      <RailSideNav sections={nav} />

      <section className="relative w-full overflow-hidden bg-gradient-to-b from-[#9cccff] to-[#0075f2]">
        <Fit w={1440} h={641} minScale={0.55}>
          <div className="absolute overflow-hidden" style={{ left: 291, top: 217.1, width: 858, height: 475.9 }}>
            <Image src={`${IMG}/hero/hero-ui-02.png`} alt="Three phones showing the redesigned DoodleLearning sign-up: create account, select plan and order summary" fill priority sizes="(min-width: 1440px) 858px, 60vw" className="object-cover" />
          </div>
        </Fit>
      </section>

      <div className="mx-auto w-full max-w-[1048px] px-5">
        {/* Overview */}
        <Section id="overview" className="grid gap-10 pt-12 md:grid-cols-[minmax(0,635px)_minmax(0,250px)] md:justify-between md:gap-16 md:pt-16">
          <div>
            <h1 className={type.title}>Discovery Education</h1>
            <P className={`mt-5 ${OVERVIEW}`}>
              <b>DoodleLearning</b> is a personalized Math and English learning platform for children aged 4–14. With 127K+ monthly visitors to its family-facing website, the business wanted to <b>drive direct-to-consumer subscription growth</b>
            </P>
            <P className={`mt-4 ${OVERVIEW}`}>
              I drove the redesign of the parent signup experience, from identifying opportunities through <b>behavioral data and user research to designing, validating and iterating</b> on solutions. I <b>collaborated</b> with product, engineering, UX research, marketing and legal to prioritize and <b>deliver a 4-phased experimentation plan.</b>
            </P>
            <a href="#cs-solution-ideation" className="mt-8 inline-flex h-10 items-center rounded-full bg-[#3a60fe] px-5 font-body text-[15px] font-semibold text-white transition-colors hover:bg-[#2d4fe0]">
              Jump to solution
            </a>
          </div>
          <dl className="space-y-6 font-body text-[15px] leading-[1.5] text-[#3d3d3d]">
            {[
              ["Status", ["Shipped"]],
              ["Role", ["Product Design Intern, Growth"]],
              ["Timeline", ["4 months"]],
              ["Team", ["1 UX Researcher", "2 Product Designers", "1 Developer", "1 Product Manager"]],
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

        {/* At a glance */}
        <Section id="at-a-glance" className={space.block}>
          <Head eyebrow="At a glance" />
          <div className={`${space.media} !mt-5 grid gap-4 md:grid-cols-3 md:gap-6`}>
            {[
              ["25.6%", "Account creation"],
              ["+6.5%", "Trial conversion lift"],
              ["4", "Growth experiments"],
            ].map(([n, l]) => (
              <div key={l} className="flex flex-col items-center rounded-[16px] bg-[#f6f6f6] px-6 py-8 text-center md:py-10">
                <p className={`${type.stat} text-[56px] md:text-[72px]`}>{n}</p>
                <p className={`${type.subheading} mt-4 font-medium text-[#393f5e]`}>{l}</p>
              </div>
            ))}
          </div>
        </Section>

        {/* Business goal */}
        <Section id="business-goal">
          <Head eyebrow="Business goal">Improve the first-time parent experience post-signup to drive activation, retention, and trial-to-paid conversion.</Head>
          <P>So, I partnered with our Product Manager and Data Analyst to analyze the conversion funnel, but the data pointed us to a bigger opportunity.</P>
          <FunnelCharts />
        </Section>

        {/* Business implication + pivot */}
        <Section id="business-implication">
          <Head eyebrow="Business implication">High drop-offs before trial activation were limiting the return on customer acquisition efforts.</Head>
          <div className={space.block}>
            <p className={type.eyebrow}>The pivot</p>
            <P className={space.eyebrow}>I brought these findings to the team and proposed shifting our focus to:</P>
            <h2 className={`${type.heading} ${space.text}`}>Helping more families sign up and start their DoodleLearning journey</h2>
          </div>
        </Section>

        {/* TL;DR */}
        <Section id="tldr">
          <Head eyebrow="TL;DR" />
          <div className="mt-6">
            <Blocks blocks={[beforeAfter]} />
          </div>
        </Section>

        <div className={`mx-[calc(50%-50vw)] ${space.section}`}>
          <QuoteMoment scriptClass={handwriting.className} />
        </div>

        {/* Hypothesis */}
        <Section id="hypothesis">
          <Head eyebrow="Our hypothesis">So, we had a hunch. Perhaps parents weren&apos;t seeing enough value to justify the effort of setting up an account or the commitment of entering their card details.</Head>
        </Section>

        {/* Speaking to users */}
        <Section id="speaking-to-users">
          <Head eyebrow="Speaking to users">But who better to challenge our assumptions than parents themselves?</Head>
          <P>I advocated for research, partnered with our Senior UX Manager to plan the study, and led 5 interviews to understand what motivated parents to try an educational platform and what held them back.</P>
          <Media caption="Led 5 moderated research sessions with parents (kids showed up in some of them as well!)">
            <Placeholder h={635} />
          </Media>
        </Section>

        {/* From insights to experiments */}
        <Section id="solution-ideation">
          <Head eyebrow="From insights to experiments">We had several ideas, but limited engineering bandwidth and competing business priorities meant we had to be intentional about what we pursued first.</Head>
          <P>I facilitated brainstorming sessions with designers and collaborated with cross-functional stakeholders to evaluate ideas against user needs, business impact and technical feasibility.</P>
          <Media>
            <div className={`${surface.panel} pb-[6%] pr-[17%]`}>
              <Image src={`${IMG}/sections/sections-08.png`} alt="Brainstorm board: the sign-up flow annotated with sticky notes, drop-off numbers and alternative flows" width={7348} height={5042} sizes="(min-width: 1048px) 837px, 83vw" className="h-auto w-full" />
            </div>
          </Media>
          <h3 className={`${type.heading} ${space.media}`}>This led to a four-phase experimentation plan, allowing us to test and learn incrementally.</h3>
        </Section>

        {/* Experiment 1 */}
        <Section id="experiment-1">
          <Head eyebrow="Experiment 1">Rethinking when and how parents create an account</Head>
          <div className={space.media}>
            <Quote insight="4/5 parents preferred moving quickly from evaluating the product to trying it." quote="You’ve not got to start changing passwords or anything like that. You’re kind of good to go. So probably just for speed more than anything." who="P04" />
          </div>
          <P className={space.media}>Our hypothesis was that aligning the signup sequence with parents&apos; expectations and reducing manual effort would help more families start a free trial.</P>

          <div className={space.block}>
            <Verdict ok={false}>Restructuring the signup journey</Verdict>
            <div className={`${space.media} mx-auto max-w-[764px] space-y-12 md:space-y-16`}>
              <Flow
                after={false}
                accountAt={2}
                caption="Parents complete subscription and child setup before creating an account."
                steps={[
                  { title: "Get started", sub: "Entry point" },
                  { title: "Select plan", sub: "Add child profile" },
                  { title: "Create account", sub: "Parent sign-up" },
                ]}
              />
              <Flow
                after
                accountAt={1}
                caption="Capture an account earlier, creating opportunities to re-engage parents who don't complete signup."
                steps={[
                  { title: "Get started", sub: "Entry point" },
                  { title: "Create account", sub: "Parent sign-up" },
                  { title: "Select plan", sub: "Add child profile" },
                ]}
              />
            </div>
          </div>

          <div className={space.block}>
            <Verdict ok>Reducing account creation effort</Verdict>
            <Media>
              <PrototypeDemo name="account" />
            </Media>
          </div>

          <div className={space.block}>
            <h3 className={type.heading}>More parents created an account, but trial conversion remained inconclusive.</h3>
            <div className={space.media}>
              <Metrics
                items={[
                  { label: "Primary metric", value: "+6.53%", note: "Free trial conversion" },
                  { label: "Secondary metric", value: "+25.6%", note: "Account creation" },
                ]}
              />
            </div>
          </div>
        </Section>

        <Bridge>We made it easier to sign up. But had we built enough trust for them to commit?</Bridge>

        {/* Experiment 2 */}
        <Section id="experiment-2">
          <Head eyebrow="Experiment 2">Reduce anxiety around trial commitment</Head>
          <div className={space.media}>
            <Quote insight="4/5 participants wanted to see how their child actually responded to Doodle before feeling comfortable paying for it." quote="I don't think I'd pay £12.99… but I don't know yet because he's not tested it… I wouldn't know until he's trialed it." who="P03" />
          </div>
          <P className={space.media}>By making billing dates, trial reminders and cancellation options transparent, we could reduce uncertainty around unexpected charges and help more parents feel comfortable entering their payment details.</P>
          <Media className={space.block}>
            <TrialNotes />
          </Media>

          <P className={space.block}>I finalized the designs in collaboration with product and content, documented component behaviors and edge cases, and prepared the developer handoff for the upcoming sprint.</P>
          <Media>
            <Placeholder />
          </Media>
          <div className={space.block}>
            <h3 className={type.subheading}>Designing beyond the happy path</h3>
          </div>
          <div className={space.media}>
            <Metrics
              items={[
                { label: "Success metric", note: "Payment completion rate" },
                { label: "North star metric", note: "Free trial conversion" },
                { label: "Expected launch", note: "Upcoming sprint" },
              ]}
            />
          </div>
        </Section>

        <Bridge>Beyond reducing commitment anxiety, could we make choosing a subscription less overwhelming?</Bridge>

        {/* Experiment 3 */}
        <Section id="experiment-3">
          <Head eyebrow="Experiment 3">Simplifying plan selection by breaking complex choices into smaller decisions</Head>
          <P>Breaking plan selection into smaller, manageable decisions could reduce cognitive load and decision friction, helping more parents progress to checkout.</P>
          <div className={space.block}>
            <h3 className={type.subheading}>Use page dividers and progressive disclosure on the subscription selection page</h3>
            <Media>
              <PrototypeDemo name="plan" />
            </Media>
          </div>
          <Media className={space.block}>
            <CardCompare />
          </Media>
          <div className={space.block}>
            <Metrics
              items={[
                { label: "Success metric", note: "Plan selection completion" },
                { label: "Overarching goal", note: "Free trial conversion" },
              ]}
            />
          </div>
        </Section>

        {/* Experiment 4 */}
        <Section id="experiment-4">
          <Head eyebrow="Experiment 4">Communicating value and setting expectations throughout signup</Head>
          <div className={space.media}>
            <Quote quote="I still don’t have a really good sense of like what does the experience, the interactivity for a child feel like…" who="P05" />
          </div>
          <P className={space.media}>By communicating what children gain from each subscription and making the remaining signup steps visible, we could reduce uncertainty around both the product&apos;s value and the effort required to get started.</P>
          <Media>
            <Placeholder />
          </Media>
          <P className={space.media}>Evaluate the impact of Experiment 3 before determining the scope and priority of Experiment 4.</P>
        </Section>

        {/* Reflections */}
        <Section id="reflections">
          <Head eyebrow="Reflections" />
          <div className="mt-5 grid gap-4 md:grid-cols-3 md:gap-6">
            {[
              ["Treat experimentation as an ongoing practice.", "I learned that research and testing don't have to be confined to specific stages of the design process. Combining behavioral data, parent interviews, and A/B testing helped me challenge assumptions, navigate conflicting perspectives, and make more informed product decisions."],
              ["Stay flexible in the solution, but intentional about the goal.", "Not every design will make it to production in its original form. Working through technical constraints, business priorities, and competing stakeholder expectations taught me to recognize which design decisions to advocate for and where to find creative compromises without losing sight of user needs."],
              ["Affective personas reminded me that everyone feels differently.", "I learned that ownership means more than delivering designs. It means identifying gaps, asking the right questions, bringing the right people into conversations, and proactively finding ways to move the project forward rather than waiting for direction."],
            ].map(([t, d]) => (
              <div key={t} className="rounded-[16px] bg-[#f6f6f6] p-6 md:p-7">
                <h3 className={type.subheading}>{t}</h3>
                <p className={`${type.small} mt-3 text-[#3d3d3d]`}>{d}</p>
              </div>
            ))}
          </div>
        </Section>

        <div className={space.section}>
          <Blocks blocks={[{ ...carousel, gap: 0 }]} />
        </div>
      </div>

      <NextStory current="doodlelearning" />
      <ContactFooter />
    </main>
  );
}
