import Image from "next/image";
import { La_Belle_Aurore } from "next/font/google";
import ContactFooter from "@/components/layout/ContactFooter";
import Fit from "@/components/ui/Fit";
import type { Block } from "@/content/case-studies/types";
import legacy from "@/content/case-studies/doodlelearning";
import Blocks from "../Blocks";
import NextStory from "../NextStory";
import RailSideNav from "../RailSideNav";
import FlowDiagram from "./FlowDiagram";
import PrototypeDemo from "./PrototypeDemo";
import QuoteMoment from "./QuoteMoment";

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

const eyebrow = "font-body text-[14px] font-light uppercase leading-[14px] tracking-[0.1px] text-[#898989]";
const h2 = "font-body text-[20px] font-semibold leading-[1.33] text-black md:text-[24px]";
const body = "font-body text-[16px] leading-[1.4] text-black md:text-[18px] [&_b]:font-semibold";
const caption = "font-body text-[16px] font-medium leading-[1.4] text-[#393f5e] md:text-[18px]";

function Section({ id, children, className = "" }: { id?: string; children: React.ReactNode; className?: string }) {
  return (
    <section id={id ? `cs-${id}` : undefined} className={`scroll-mt-[72px] ${className}`}>
      {children}
    </section>
  );
}

function Quote({ insight, quote, who }: { insight?: string; quote: string; who: string }) {
  // No border: a soft frosted panel with a quote mark leading the text.
  return (
    <blockquote className="mt-2 flex gap-4 rounded-[16px] bg-[#324cd5]/[0.05] px-5 py-6 backdrop-blur-md md:gap-5 md:px-8">
      <svg aria-hidden width="28" height="22" viewBox="0 0 28 22" className="mt-0.5 shrink-0 text-[#324cd5]/60">
        <path fill="currentColor" d="M0 22V13.2C0 9.6 .9 6.6 2.6 4.2 4.3 1.8 6.8.4 10 0l1.1 2.9C9.2 3.5 7.8 4.6 6.9 6.2 6 7.7 5.6 9.3 5.7 11H11v11H0Zm17 0V13.2c0-3.6.9-6.6 2.6-9C21.3 1.8 23.8.4 27 0l1 2.9c-1.9.6-3.3 1.7-4.2 3.3-.9 1.5-1.3 3.1-1.2 4.8H28v11H17Z" />
      </svg>
      <div className="font-body italic">
        {insight && <p className="text-[16px] font-bold leading-[1.5] tracking-[-0.2px] text-black/80 md:text-[18px]">{insight}</p>}
        <p className={`text-[15px] leading-[1.6] tracking-[-0.3px] text-[#292a27] md:text-[16px] ${insight ? "mt-2.5" : ""}`}>
          “{quote}” — <b className="font-bold">{who}</b>
        </p>
      </div>
    </blockquote>
  );
}

// Empty grey panel standing in for artwork that hasn't been made yet (same size and colour as in Figma).
function Placeholder({ children, h = 528 }: { children?: React.ReactNode; h?: number }) {
  return (
    <div className="relative w-full overflow-hidden rounded-[8px] bg-[#f8f8f8]" style={{ aspectRatio: `1008/${h}` }}>
      {children}
    </div>
  );
}

function Metrics({ items, big = false }: { items: { label: string; value?: string; note: string }[]; big?: boolean }) {
  return (
    <div className="flex flex-wrap justify-center gap-x-12 gap-y-6">
      {items.map((m) => (
        <div key={m.label} className={big ? "w-[288px] max-w-full" : ""}>
          <p className="font-body text-[14px] leading-[22px] text-[#6a6a6a] md:text-[16px]">{m.label}</p>
          {m.value && <p className="mt-1.5 font-body text-[56px] font-semibold leading-[1.2] tracking-[-3px] text-black md:text-[72px]">{m.value}</p>}
          <p className="mt-1.5 font-body text-[14px] font-bold leading-[22px] text-[#6a6a6a] md:text-[16px]">{m.note}</p>
        </div>
      ))}
    </div>
  );
}

// The two funnel charts from the data analysis, staggered, with hand-drawn brackets pointing at the two numbers.
function FunnelCharts() {
  const charts = {
    conversion: { src: `${IMG}/funnel-data/trial-conversion.png`, w: 2170, h: 725, alt: "Chart: of everyone who started a trial, only 14.3% cancelled" },
    activation: { src: `${IMG}/funnel-data/trial-activation.png`, w: 2172, h: 724, alt: "Chart: abandonment at each step of the sign-up funnel, ending at 62.5% at checkout" },
  };
  const frame = "overflow-hidden rounded-[9px] border-[0.56px] border-black bg-white";
  const stat = "font-body text-[21px] font-bold leading-[1.1] text-[#393f5e]";
  const small = "font-body text-[9px] font-medium leading-[1.3] text-[#393f5e]";
  return (
    <>
      <div className="hidden md:block">
        <Fit w={1008} h={308}>
          <div className="relative h-[308px] w-[1008px]">
            <div className={`absolute ${frame}`} style={{ left: 376.5, top: 36.5, width: 472.7, height: 157.9 }}>
              <Image src={charts.conversion.src} alt={charts.conversion.alt} fill sizes="480px" className="object-cover" />
            </div>
            <div className={`absolute ${frame}`} style={{ left: 120, top: 115, width: 472.4, height: 157.5 }}>
              <Image src={charts.activation.src} alt={charts.activation.alt} fill sizes="480px" className="object-cover" />
            </div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`${IMG}/funnel-data/bracket-left.svg`} alt="" width={7.9} height={62.2} className="absolute -scale-y-100 rotate-180" style={{ left: 109, top: 109 }} />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`${IMG}/funnel-data/bracket-right.svg`} alt="" width={7.9} height={62.2} className="absolute" style={{ left: 854, top: 139 }} />
            <div className="absolute text-right" style={{ left: 0, top: 123, width: 104 }}>
              <p className={stat}>86.3%</p>
              <p className={small}>of interested visitors never started a free trial</p>
            </div>
            <p className="absolute" style={{ left: 866, top: 145, width: 142 }}>
              <span className={small}>Only </span>
              <span className={stat}>14.3% </span>
              <span className={small}>cancelled their subscription after starting a trial</span>
            </p>
          </div>
        </Fit>
      </div>
      <div className="space-y-6 md:hidden">
        {[
          { c: charts.activation, n: "86.3%", t: "of interested visitors never started a free trial" },
          { c: charts.conversion, n: "Only 14.3%", t: "cancelled their subscription after starting a trial" },
        ].map(({ c, n, t }) => (
          <figure key={n}>
            <div className={frame}>
              <Image src={c.src} alt={c.alt} width={c.w} height={c.h} sizes="100vw" className="h-auto w-full" />
            </div>
            <figcaption className="mt-2 font-body text-[14px] font-medium text-[#393f5e]">
              <b className="text-[20px] font-bold">{n}</b> {t}
            </figcaption>
          </figure>
        ))}
      </div>
    </>
  );
}

// Experiment 2's screens (the trial lifecycle) aren't animated yet. The panel keeps Figma's notes as soft note
// cards (red for the problem, green for each change), leaving the middle free for the screens.
const RED_CARD = "rounded-[16px] bg-[#f8ddd8] px-6 py-5 text-[#6e211b] shadow-[0_6px_16px_-6px_rgba(0,0,0,0.12)]";
const GREEN_CARD = "rounded-[16px] bg-[#e3fadb] px-6 py-5 text-[#2f6b1e] shadow-[0_6px_16px_-6px_rgba(0,0,0,0.12)]";

function TrialNotes() {
  const problem = "Although we communicated the price, parents had limited visibility into what would happen during the trial and how they could cancel.";
  const changes = [
    "We introduced a trial timeline to make the financial commitment predictable before parents entered their card details.",
    "We highlighted the existing reminder email to reassure parents who might worry about forgetting to cancel.",
    "We placed cancellation information directly below the CTA, addressing a potential concern right when parents were deciding whether to proceed.",
  ];
  const text = "font-body text-[16px] leading-[1.5]";
  return (
    <>
      <div className="hidden md:block">
        <Fit w={1008} h={528}>
          <div className="relative h-[528px] w-[1008px] overflow-hidden rounded-[8px] bg-[#f8f8f8]">
            <p className={`absolute w-[280px] ${text} ${RED_CARD}`} style={{ left: 32, top: 300 }}>
              {problem}
            </p>
            {changes.map((c, i) => (
              <p key={c} className={`absolute w-[300px] ${text} ${GREEN_CARD}`} style={{ left: 680, top: 24 + i * 162 }}>
                {c}
              </p>
            ))}
          </div>
        </Fit>
      </div>
      <div className="md:hidden">
        <Placeholder />
        <div className="mt-4 space-y-3">
          <p className={`${text} ${RED_CARD}`}>{problem}</p>
          {changes.map((c) => (
            <p key={c} className={`${text} ${GREEN_CARD}`}>
              {c}
            </p>
          ))}
        </div>
      </div>
    </>
  );
}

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
        <Section id="overview" className="grid gap-10 pt-8 md:grid-cols-[minmax(0,635px)_minmax(0,250px)] md:justify-between md:gap-16">
          <div>
            <h1 className="font-body text-[30px] font-bold leading-[1.2] text-black md:text-[36px]">Discovery Education</h1>
            <div className="mt-6 space-y-6 font-body text-[16px] leading-[1.2] text-[#3d3d3d] md:mt-8 md:text-[18px] [&_b]:font-semibold">
              <p>
                <b>DoodleLearning</b> is a personalized Math and English learning platform for children aged 4–14. With 127K+ monthly visitors to its family-facing website, the business wanted to<b> drive direct-to-consumer subscription growth</b>
              </p>
              <p>
                I drove the redesign of the parent signup experience, from identifying opportunities through <b>behavioral data and user research to designing, validating and iterating</b> on solutions. I <b>collaborated</b> with product, engineering, UX research, marketing and legal to prioritize and <b>deliver a 4-phased experimentation plan.</b>
              </p>
            </div>
            <a href="#cs-solution-ideation" className="mt-9 inline-flex h-[28px] items-center rounded-[14px] bg-[#3a60fe] px-[17px] font-body text-[16px] font-medium text-white">
              Jump to Solution
            </a>
          </div>
          <dl className="space-y-6 font-body text-[16px] leading-[1.4] text-black md:text-[18px]">
            <dd className="font-bold">Shipped</dd>
            <div>
              <dt className="font-bold">Role</dt>
              <dd>Product Design Intern, Growth</dd>
            </div>
            <div>
              <dt className="font-bold">Timeline</dt>
              <dd>4 Months</dd>
            </div>
            <div>
              <dt className="font-bold">Team</dt>
              <dd>1 UX Researcher</dd>
              <dd>2 Product Designers</dd>
              <dd>1 Developer</dd>
              <dd>1 Product Manager</dd>
            </div>
          </dl>
        </Section>

        {/* At a glance */}
        <Section id="at-a-glance" className="mt-16 md:mt-[83px]">
          <p className={eyebrow}>At a glance</p>
          <div className="mt-[15px] grid gap-5 md:grid-cols-3">
            {[
              ["25.6%", "Account creation"],
              ["+6.5%", "Trial conversion lift"],
              ["4", "Growth experiments"],
            ].map(([n, l]) => (
              <div key={l} className="flex flex-col items-center rounded-[8px] border border-black/[0.12] bg-[#f8f8f8] px-4 pb-10 pt-[30px] text-center">
                <p className="font-body text-[56px] font-medium leading-[1.17] text-[#324cd5] md:text-[80px]">{n}</p>
                <p className="mt-[11px] font-body text-[18px] font-medium leading-[24px] text-[#393f5e] md:text-[20px]">{l}</p>
              </div>
            ))}
          </div>
        </Section>

        {/* Business goal */}
        <Section id="business-goal" className="mt-16">
          <p className={eyebrow}>Business goal</p>
          <h2 className={`${h2} mt-3`}>Improve the first-time parent experience post-signup to drive activation, retention, and trial-to-paid conversion.</h2>
        </Section>
        <p className={`${body} mt-4`}>So, I partnered with our Product Manager and Data Analyst to analyze the conversion funnel, but the data pointed us to a bigger opportunity</p>
        <div className="mt-8 md:mt-0">
          <FunnelCharts />
        </div>

        {/* Business implication + pivot */}
        <Section id="business-implication" className="mt-8 md:mt-[31px]">
          <p className={eyebrow}>Business implication</p>
          <p className={`${body} mt-3`}>High drop-offs before trial activation were limiting the return on customer acquisition efforts.</p>
          <p className={`${eyebrow} mt-6`}>The pivot</p>
          <p className={`${body} mt-3`}>I brought these findings to the team and proposed shifting our focus to:</p>
          <p className={`${h2} mt-3`}>Helping more families sign up and start their DoodleLearning Journey</p>
        </Section>

        {/* TL;DR */}
        <Section id="tldr" className="mt-10">
          <p className={`${eyebrow} opacity-40`}>TL;DR</p>
          <div className="mt-6">
            <Blocks blocks={[beforeAfter]} />
          </div>
        </Section>

        <div className="mx-[calc(50%-50vw)]">
          <QuoteMoment scriptClass={handwriting.className} />
        </div>

        {/* Hypothesis */}
        <Section id="hypothesis">
          <p className={eyebrow}>Our hypothesis</p>
          <h2 className={`${h2} mt-3`}>So, we had a hunch. Perhaps parents weren&apos;t seeing enough value to justify the effort of setting up an account or the commitment of entering their card details.</h2>
        </Section>

        {/* Speaking to users */}
        <Section id="speaking-to-users" className="mt-16 md:mt-[88px]">
          <p className={eyebrow}>Speaking to users</p>
          <h2 className={`${h2} mt-3`}>But who better to challenge our assumptions than parents themselves?</h2>
          <p className={`${body} mt-3`}>I advocated for research, partnered with our Senior UX Manager to plan the study, and led 5 interviews to understand what motivated parents to try an educational platform and what held them back.</p>
          <div className="mt-7">
            <Placeholder h={635} />
          </div>
          <p className={`${caption} mt-3 text-center`}>Led 5 moderated research sessions with parents (Kids showed up in some of them as well!)</p>
        </Section>

        {/* From insights to experiments */}
        <Section id="solution-ideation" className="mt-16 md:mt-[112px]">
          <p className={eyebrow}>From insights to experiments</p>
          <h2 className={`${h2} mt-7`}>We had several ideas, but limited engineering bandwidth and competing business priorities meant we had to be intentional about what we pursued first.</h2>
          <p className={`${body} mt-2`}>I facilitated brainstorming sessions with designers and collaborated with cross-functional stakeholders to evaluate ideas against user needs, business impact and technical feasibility.</p>
          <div className="mt-7 overflow-hidden rounded-[8px] bg-[#f8f8f8] pb-[6%] pr-[17%]">
            <Image src={`${IMG}/sections/sections-08.png`} alt="Brainstorm board: the sign-up flow annotated with sticky notes, drop-off numbers and alternative flows" width={7348} height={5042} sizes="(min-width: 1048px) 837px, 83vw" className="h-auto w-full" />
          </div>
          <h2 className={`${h2} mt-3`}>This led to a four-phase experimentation plan, allowing us to test and learn incrementally.</h2>
        </Section>

        {/* Experiment 1 */}
        <Section id="experiment-1" className="mt-12 md:mt-16">
          <p className={eyebrow}>Experiment 1</p>
          <h2 className={`${h2} mt-2`}>Rethinking when and how parents create an account</h2>
          <div className="mt-2">
            <Quote insight="4/5 parents preferred moving quickly from evaluating the product to trying it." quote="You’ve not got to start changing passwords or anything like that. You’re kind of good to go. So probably just for speed more than anything." who="P04" />
          </div>
          <p className={`${body} mt-2`}>Our hypothesis was that aligning the signup sequence with parents&apos; expectations and reducing manual effort would help more families start a free trial.</p>
          <p className={`${body} mt-6`}>❌ RESTRUCTURING THE SIGNUP JOURNEY</p>

          <div className="mx-auto mt-14 max-w-[764px] space-y-10 md:space-y-14">
            <div>
              <p className={caption}>BEFORE</p>
              <div className="mx-auto mt-8 max-w-[658px] md:mt-12">
                <FlowDiagram
                  accountAt={2}
                  steps={[
                    { title: "Get started", sub: "Entry point" },
                    { title: "Select plan", sub: "Add child profile" },
                    { title: "Create account", sub: "Parent sign-up" },
                  ]}
                />
              </div>
              <p className={`${caption} mt-8`}>Parents complete subscription and child setup before creating an account.</p>
            </div>
            <div>
              <p className={caption}>AFTER</p>
              <div className="mx-auto mt-8 max-w-[658px] md:mt-12">
                <FlowDiagram
                  accountAt={1}
                  steps={[
                    { title: "Get started", sub: "Entry point" },
                    { title: "Create account", sub: "Parent sign-up" },
                    { title: "Select plan", sub: "Add child profile" },
                  ]}
                />
              </div>
              <p className={`${caption} mt-8`}>Capture an account earlier, creating opportunities to re-engage parents who don&apos;t complete signup.</p>
            </div>
          </div>

          <p className={`${body} mt-16`}>✅ REDUCING ACCOUNT CREATION EFFORT</p>
          <div className="mt-10">
            <PrototypeDemo name="account" />
          </div>

          <h2 className={`${h2} mt-16 md:mt-20`}>More parents created an account, but trial conversion remained inconclusive.</h2>
          <div className="mt-12 md:mt-20">
            <Metrics
              big
              items={[
                { label: "PRIMARY METRIC", value: "+6.53%", note: "Free trial conversion" },
                { label: "SECONDARY METRIC", value: "+25.6%", note: "Account creation" },
              ]}
            />
          </div>
          <h2 className={`${h2} mt-16 md:mt-20`}>We made it easier to sign up. But had we built enough trust for them to commit?</h2>
        </Section>

        {/* Experiment 2 */}
        <Section id="experiment-2" className="mt-12 md:mt-16">
          <p className={eyebrow}>Experiment 2</p>
          <h2 className={`${h2} mt-2`}>Reduce anxiety around trial commitment</h2>
          <div className="mt-2">
            <Quote insight="4/5 participants wanted to see how their child actually responded to Doodle before feeling comfortable paying for it" quote="I don't think I'd pay £12.99… but I don't know yet because he's not tested it… I wouldn't know until he's trialed it." who="P03" />
          </div>
          <p className={`${body} mt-2`}>By making billing dates, trial reminders and cancellation options transparent, we could reduce uncertainty around unexpected charges and help more parents feel comfortable entering their payment details.</p>
          <div className="mt-10">
            <TrialNotes />
          </div>
          <p className={`${body} mt-10`}>I finalized the designs in collaboration with product and content, documented component behaviors and edge cases, and prepared the developer handoff for the upcoming sprint.</p>
          <div className="mt-10">
            <Placeholder />
          </div>
          <p className={`${body} mt-10 font-bold`}>Designing beyond the happy path</p>
          <div className="mt-2">
            <Metrics
              items={[
                { label: "SUCCESS METRIC", note: "Payment completion rate" },
                { label: "NORTH STAR METRIC", note: "Free trial conversion" },
                { label: "EXPECTED LAUNCH", note: "Upcoming sprint" },
              ]}
            />
          </div>
        </Section>

        <h2 className={`${h2} mt-12`}>Beyond reducing commitment anxiety, could we make choosing a subscription less overwhelming?</h2>

        {/* Experiment 3 */}
        <Section id="experiment-3" className="mt-8">
          <p className={eyebrow}>Experiment 3</p>
          <h2 className={`${h2} mt-2`}>Simplifying plan selection by breaking complex choices into smaller decisions.</h2>
          <p className={`${body} mt-2`}>Breaking plan selection into smaller, manageable decisions could reduce cognitive load and decision friction, helping more parents progress to checkout.</p>
          <ol className={`${body} mt-6 list-decimal pl-7`}>
            <li>Use page dividers and progressive disclosure on the subscription selection page</li>
          </ol>
          <div className="mt-10">
            <PrototypeDemo name="plan" />
          </div>
          <div className="mt-12 md:mt-20">
            <Metrics
              big
              items={[
                { label: "SUCCESS METRIC", note: "Plan selection completion" },
                { label: "OVERARCHING GOAL", note: "Free trial conversion" },
              ]}
            />
          </div>
        </Section>

        {/* Experiment 4 */}
        <Section id="experiment-4" className="mt-12 md:mt-16">
          <p className={eyebrow}>Experiment 4</p>
          <h2 className={`${h2} mt-2`}>Communicating value and setting expectations throughout signup</h2>
          <div className="mt-2">
            <Quote quote="I still don’t have a really good sense of like what does the experience, the interactivity for a child feel like…" who="P05" />
          </div>
          <p className={`${body} mt-2`}>By communicating what children gain from each subscription and making the remaining signup steps visible, we could reduce uncertainty around both the product&apos;s value and the effort required to get started.</p>
          <div className="mt-10">
            <Placeholder />
          </div>
          <p className={`${body} mt-10 md:mt-20`}>Evaluate the impact of Experiment 3 before determining the scope and priority of Experiment 4.</p>
        </Section>

        {/* Reflections */}
        <Section id="reflections" className="mt-16 md:mt-[91px]">
          <p className={eyebrow}>Reflections</p>
          <div className="mt-4 space-y-2 font-body text-[16px] leading-[1.5] tracking-[-0.4px] text-[#1e1e1e] md:text-[18px] [&_b]:font-bold">
            <p>
              <b>Treat experimentation as an ongoing practice. </b>I learned that research and testing don&apos;t have to be confined to specific stages of the design process. Combining behavioral data, parent interviews, and A/B testing helped me challenge assumptions, navigate conflicting perspectives, and make more informed product decisions.
            </p>
            <p>
              <b>Stay flexible in the solution, but intentional about the goal. </b>Not every design will make it to production in its original form. Working through technical constraints, business priorities, and competing stakeholder expectations taught me to recognize which design decisions to advocate for and where to find creative compromises without losing sight of user needs.
            </p>
            <p>
              <b>Affective personas reminded me that everyone feels differently. </b>I learned that ownership means more than delivering designs. It means identifying gaps, asking the right questions, bringing the right people into conversations, and proactively finding ways to move the project forward rather than waiting for direction.
            </p>
          </div>
        </Section>

        <div className="mt-16">
          <Blocks blocks={[{ ...carousel, gap: 0 }]} />
        </div>
      </div>

      <NextStory current="doodlelearning" />
      <ContactFooter />
    </main>
  );
}
