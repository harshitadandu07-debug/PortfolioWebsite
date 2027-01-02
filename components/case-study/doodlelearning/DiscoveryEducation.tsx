import Image from "next/image";
import HomeFooter from "@/components/layout/HomeFooter";
import Fit from "@/components/ui/Fit";
import type { Block } from "@/content/case-studies/types";
import legacy from "@/content/case-studies/doodlelearning";
import Blocks from "../Blocks";
import NextStory from "../NextStory";
import RailSideNav from "../RailSideNav";
import CardCompare from "./CardCompare";
import FlowDiagram from "./FlowDiagram";
import PrototypeDemo from "./PrototypeDemo";
import HeroCursors from "./HeroCursors";
import Launch from "./Launch";
import StepperCompare from "./StepperCompare";
import QuoteMoment from "./QuoteMoment";
import { TrialMain } from "./TrialScreens";
import { phase, space, surface, type } from "./tokens";

// Discovery Education case study, laid out from the Figma frame "Discovery Education — Case Study" (node 261:179)
// as a fluid 1008px column. The Before/After toggle (with the scroll-driven sign-up funnel) and the photo carousel
// are reused from the older canvas data in content/case-studies/doodlelearning.ts.


const IMG = "/images/case-studies/doodlelearning";

// Harshita's nine nav stops. Some cover several sections: Goal includes the business implication, and A/B testing
// starts at Experiment 1 and runs through the handoff and Experiments 2 to 4.
const nav = [
  { id: "overview", label: "Overview" },
  { id: "at-a-glance", label: "Impact" },
  { id: "business-goal", label: "Goal" },
  { id: "tldr", label: "TL;DR" },
  { id: "hypothesis", label: "Our hypothesis" },
  { id: "speaking-to-users", label: "User research" },
  { id: "solution-ideation", label: "Solution ideation" },
  { id: "experiment-1", label: "A/B testing" },
  { id: "launch", label: "Launch" },
  { id: "reflections", label: "Reflections" },
];

// The toggle keeps its artwork; its old captions are gone from the Figma frame, so they're dropped here.
const toggle = legacy.blocks.find((b) => b.kind === "toggle") as Extract<Block, { kind: "toggle" }>;
const art = (c: { type: string }) => c.type !== "text";
// The three phones (sections-06) are shown a little larger than in the old canvas (480 → 580 wide), still centred.
type Child = (typeof toggle.states.after.children)[number];
const PHONES = { w: 580, h: 580 * (382 / 480) };
const bigger = (c: Child): Child =>
  "src" in c && typeof c.src === "string" && c.src.endsWith("sections-06.png")
    ? { ...c, w: PHONES.w, h: PHONES.h, x: (1008 - PHONES.w) / 2, y: 42.4 + (574 - PHONES.h) / 2 }
    : c;
const beforeAfter: Block = {
  ...toggle,
  gap: 0,
  h: 616.4,
  states: {
    before: { ...toggle.states.before, children: toggle.states.before.children.filter(art).map(bigger) },
    after: { ...toggle.states.after, children: toggle.states.after.children.filter(art).map(bigger) },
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

const P = ({ children, className = space.text, id }: { children: React.ReactNode; className?: string; id?: string }) => <p id={id} className={`${type.body} ${className}`}>{children}</p>;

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
  // No border: the same pale blue panel as the callouts in the Bloom case study, with a blue quote mark leading the text.
  return (
    <blockquote className="flex gap-4 rounded-[16px] bg-[#e8f0ff] px-5 py-6 md:gap-5 md:px-8 md:py-7">
      <svg aria-hidden width="24" height="19" viewBox="0 0 28 22" className="mt-1 shrink-0 text-[#3a60fe]">
        <path fill="currentColor" d="M0 22V13.2C0 9.6 .9 6.6 2.6 4.2 4.3 1.8 6.8.4 10 0l1.1 2.9C9.2 3.5 7.8 4.6 6.9 6.2 6 7.7 5.6 9.3 5.7 11H11v11H0Zm17 0V13.2c0-3.6.9-6.6 2.6-9C21.3 1.8 23.8.4 27 0l1 2.9c-1.9.6-3.3 1.7-4.2 3.3-.9 1.5-1.3 3.1-1.2 4.8H28v11H17Z" />
      </svg>
      <div>
        {insight && <p className="type-body-m font-semibold text-[#1e1e1e]">{insight}</p>}
        <p className={`type-body-s italic text-[#3d3d3d] ${insight ? "mt-2" : ""}`}>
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


// Results row: label, optional big number, what it measures. Same look for every experiment.
function Metrics({ items }: { items: { label: string; value?: string; note: string }[] }) {
  return (
    <div className={`grid gap-4 ${items.length === 3 ? "md:grid-cols-3" : "md:grid-cols-2"}`}>
      {items.map((m) => (
        <div key={m.label} className="surface-gray px-6 py-6 md:px-8 md:py-7">
          <p className={type.eyebrow}>{m.label}</p>
          {m.value && <p className={`${type.metric} mt-4`}>{m.value}</p>}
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
    activation: { src: `${IMG}/funnel-data/trial-activation.png`, w: 2172, h: 724, alt: "Chart: abandonment at each step of the signup funnel, ending at 62.5% at checkout" },
    conversion: { src: `${IMG}/funnel-data/trial-conversion.png`, w: 2170, h: 725, alt: "Chart: of everyone who started a trial, only 14.3% canceled" },
  };
  const frame = "absolute overflow-hidden rounded-[16px] border border-black/10 bg-white shadow-[0_12px_32px_-16px_rgba(0,0,0,0.18)]";
  const { card } = FUNNEL;
  return (
    <>
      <div className={`${space.media} relative hidden w-full lg:block`}>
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
            <img src={`${IMG}/funnel-data/bracket-left.svg`} alt="" width={12} height={100} className="absolute -scale-y-100 rotate-180" style={{ left: 478, top: 42 }} />
            <div className="absolute text-right" style={{ left: 0, top: 216, width: 178 }}>
              <p className={`${type.stat} text-[36px]`}>86.3%</p>
              <p className={`${type.small} mt-2 font-medium text-[#393f5e]`}>of interested visitors never started a free trial</p>
            </div>
            {/* Sits to the left of the first (top) chart, mirroring the 86.3% callout under it. */}
            <div className="absolute text-right" style={{ left: 250, top: 46, width: 212 }}>
              <p className={`${type.small} font-medium text-[#393f5e]`}>
                Only <span className={`${type.stat} text-[36px]`}>14.3%</span>
              </p>
              <p className={`${type.small} mt-2 font-medium text-[#393f5e]`}>canceled their subscription after starting a trial</p>
            </div>
          </div>
        </Fit>
      </div>
      <div className={`${space.media} space-y-10 lg:hidden`}>
        {[
          { c: charts.activation, n: "86.3%", t: "of interested visitors never started a free trial" },
          { c: charts.conversion, n: "Only 14.3%", t: "canceled their subscription after starting a trial" },
        ].map(({ c, n, t }) => (
          <figure key={n}>
            <figcaption className="flex flex-wrap items-baseline gap-x-2">
              <span className={`${type.stat} text-[length:var(--fs-h1)]`}>{n}</span>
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

// A question that carries the story from one experiment into the next: dark text, with its key phrase (`<Key>`) in blue.
const Key = ({ children }: { children: React.ReactNode }) => <span className="text-[#324cd5]">{children}</span>;
function Bridge({ children }: { children: React.ReactNode }) {
  return <p className={`${type.heading} ${space.section}`}>{children}</p>;
}

function Flow({ after, steps, accountAt, caption }: { after: boolean; steps: { title: string; sub: string }[]; accountAt: number; caption: string }) {
  return (
    <figure>
      {/* On the page's grey panel, like the other figures. */}
      <div className={`${surface.panel} px-6 py-8 md:px-12 md:py-10`}>
        <p className={`${phase.label} ${after ? phase.after : phase.before} text-center`}>{after ? "After" : "Before"}</p>
        <div className="mx-auto mt-6 max-w-[658px]">
          <FlowDiagram accountAt={accountAt} steps={steps} />
        </div>
      </div>
      <figcaption className={`${type.caption} ${space.caption} text-center`}>{caption}</figcaption>
    </figure>
  );
}

export default function DiscoveryEducation() {
  return (
    <HomeFooter paper="white">
    <main className="bg-white">
      <RailSideNav sections={nav} />

      <section className="relative w-full overflow-hidden bg-gradient-to-b from-[#9cccff] to-[#0075f2]">
        <Fit w={1440} h={641} minScale={0.55}>
          <div className="absolute overflow-hidden" style={{ left: 291, top: 217.1, width: 858, height: 475.9 }}>
            <Image src={`${IMG}/hero/hero-ui-02.png`} alt="Three phones showing the redesigned DoodleLearning signup: create account, select plan and order summary" fill priority sizes="(min-width: 1440px) 858px, 60vw" className="object-cover" />
          </div>
          <HeroCursors />
        </Fit>
      </section>

      <div className="cs-page">
        {/* Overview */}
        <Section id="overview" className="cs-overview pt-12 md:pt-16">
          <div className="min-w-0">
            <h1 className={type.title}>Discovery Education</h1>
            <p className={`${type.lead} mt-5`}>
              <b>DoodleLearning</b> is a personalized math and English learning platform for children aged 4–14. With 127K+ monthly visitors to its family-facing website, the business wanted to <b>drive direct-to-consumer subscription growth</b>.
            </p>
            <p className={`${type.lead} mt-4`}>
              I drove the redesign of the parent signup experience, from identifying opportunities through <b>behavioral data and user research to designing, validating and iterating</b> on solutions. I <b>collaborated</b> with product, engineering, UX research, marketing and legal to prioritize and <b>deliver a 4-phased experimentation plan.</b>
            </p>
            <a href="#cs-solution-ideation" className="mt-8 inline-flex h-10 items-center rounded-full bg-[#0071bc] px-5 type-body-s font-semibold text-white transition-colors hover:bg-[#005f9e]">
              Jump to solution
            </a>
          </div>
          <dl className="type-body-s space-y-6 text-[#3d3d3d] min-w-0">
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
          <div className={`${space.media} !mt-5 grid gap-4 md:grid-cols-3`}>
            {[
              ["25.6%", "Account creation"],
              ["+6.5%", "Trial conversion lift"],
              ["4", "Growth experiments"],
            ].map(([n, l]) => (
              <div key={l} className="surface-gray flex flex-col items-center px-6 py-8 text-center md:py-10">
                <p className={`${type.metric}`}>{n}</p>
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
          <QuoteMoment />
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
            <Image
              src="/images/case-studies/doodlelearning/research/parent-interviews.png"
              alt="A video call from one of the parent research sessions"
              width={1000}
              height={457}
              sizes="(min-width: 1024px) 1008px, 100vw"
              className="h-auto w-full rounded-[16px]"
            />
          </Media>
        </Section>

        {/* From insights to experiments */}
        <Section id="solution-ideation">
          <Head eyebrow="From insights to experiments">We had several ideas, but limited engineering bandwidth and competing business priorities meant we had to be intentional about what we pursued first.</Head>
          <P>I facilitated brainstorming sessions with designers and collaborated with cross-functional stakeholders to evaluate ideas against user needs, business impact and technical feasibility.</P>
          <Media>
            <div className={`${surface.panel} pb-[6%] pr-[17%]`}>
              <Image src={`${IMG}/sections/sections-08.png`} alt="Brainstorm board: the signup flow annotated with sticky notes, drop-off numbers and alternative flows" width={7348} height={5042} sizes="(min-width: 1048px) 837px, 83vw" className="h-auto w-full" />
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
            <div className={`${space.media} space-y-12 md:space-y-16`}>
              <Flow
                after={false}
                accountAt={2}
                caption="Parents complete subscription and child setup before creating an account"
                steps={[
                  { title: "Get started", sub: "Entry point" },
                  { title: "Select plan", sub: "Add child profile" },
                  { title: "Create account", sub: "Parent signup" },
                ]}
              />
              <Flow
                after
                accountAt={1}
                caption="Encourage parents to create an account earlier, creating opportunities to re-engage parents who don't complete signup"
                steps={[
                  { title: "Get started", sub: "Entry point" },
                  { title: "Create account", sub: "Parent signup" },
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

        <Bridge>We made it easier to sign up. But had we <Key>built enough trust</Key> for them to commit?</Bridge>

        {/* Experiment 2 */}
        <Section id="experiment-2">
          <Head eyebrow="Experiment 2">Reduce anxiety around trial commitment</Head>
          <div className={space.media}>
            <Quote insight="4/5 participants wanted to see how their child actually responded to Doodle before feeling comfortable paying for it." quote="I don't think I'd pay £12.99… but I don't know yet because he's not tested it… I wouldn't know until he's trialed it." who="P03" />
          </div>
          <P className={space.media}>By making billing dates, trial reminders and cancellation options transparent, we could reduce uncertainty around unexpected charges and help more parents feel comfortable entering their payment details.</P>
          <div className={space.block}>
            <h3 className={type.subheading}>Making trial and billing details more transparent</h3>
            <Media>
              <TrialMain />
            </Media>
          </div>
        </Section>

        <Bridge>Beyond reducing commitment anxiety, could we make <Key>choosing a subscription less overwhelming</Key>?</Bridge>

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
        </Section>

        {/* Experiment 4 */}
        <Section id="experiment-4">
          <Head eyebrow="Experiment 4">Communicating value and setting expectations throughout signup</Head>
          <div className={space.media}>
            <Quote quote="I still don’t have a really good sense of like what does the experience, the interactivity for a child feel like…" who="P05" />
          </div>
          <P className={space.media}>By communicating what children gain from each subscription and making the remaining signup steps visible, we could reduce uncertainty around both the product&apos;s value and the effort required to get started.</P>
          <Media>
            <StepperCompare />
          </Media>
        </Section>

        {/* Launch */}
        <Section id="launch">
          <Head eyebrow="Launch">We rolled out the redesigned signup experience to 100% of users across desktop and mobile.</Head>
          <Launch />
        </Section>

        {/* Reflections */}
        <Section id="reflections">
          <Head eyebrow="Reflections" />
          {[
            {
              title: "Friction isn't always about effort.",
              body: "A parent might be perfectly comfortable filling out a five-field form but hesitate to enter their card details. I learned that sometimes reducing friction means adding information, especially when parents need reassurance before making a commitment.",
              img: "friction-curve.png",
              alt: "Sketch: as signup moves from create account to payment, effort falls while perceived commitment rises; they cross at choose plan, marked fewer clicks, bigger decision",
              caption: "Fewer clicks, bigger decision",
            },
            {
              title: "Treat experimentation as an ongoing practice.",
              body: "Not every experiment yielded the results we expected. I learned to make sense of inconclusive outcomes, revisit our assumptions and use the evidence we gathered to build stakeholder confidence in what to explore next.",
              img: "experiment-path.png",
              alt: "Sketch: the signup experiment led to more accounts created, but its effect on trial starts was unclear, which pointed to testing trial reminders",
              caption: "Every experiment informs the next",
            },
          ].map((r, i) => (
            <div key={r.title} className={i === 0 ? "mt-6" : space.block}>
              <p className={`${type.caption} text-[#6e6e6e]`}>{String(i + 1).padStart(2, "0")}</p>
              <h3 className={`${type.subheading} ${space.eyebrow}`}>{r.title}</h3>
              <P>{r.body}</P>
              <Media caption={r.caption}>
                <div className={`${surface.panel} flex justify-center px-6 py-8 md:py-9`}>
                  <Image src={`${IMG}/reflections/${r.img}`} alt={r.alt} width={1672} height={941} sizes="(min-width: 1048px) 480px, 80vw" className="h-auto w-full max-w-[480px]" />
                </div>
              </Media>
            </div>
          ))}
        </Section>

        <div className={space.section}>
          <Blocks blocks={[{ ...carousel, gap: 0 }]} />
        </div>
      </div>

      <NextStory current="doodlelearning" />
    </main>
    </HomeFooter>
  );
}
