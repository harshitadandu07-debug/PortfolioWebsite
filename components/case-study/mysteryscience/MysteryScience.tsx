import Image from "next/image";
import HomeFooter from "@/components/layout/HomeFooter";
import Fit from "@/components/ui/Fit";
import Swipe from "@/components/ui/Swipe";
import NextStory from "../NextStory";
import RailSideNav from "../RailSideNav";
import MysteryAnnotations from "./MysteryAnnotations";
import { space, type } from "../doodlelearning/tokens";

// Mystery Science case study, laid out from the Figma frame "Mystery Science" (node 690:3613, page "Case
// Study-Design Systems") on the same 1008px case-study column and type/spacing tokens as the Discovery Education page.
// The annotated Before/After figures are 2x exports of the Figma panels (component borders included); the hero film and
// the responsive-behaviour clip are Harshita's own exports.

const IMG = "/images/case-studies/mysteryscience";
const VID = "/videos/case-studies/mysteryscience";

const nav = [
  { id: "overview", label: "Overview" },
  { id: "problem", label: "Problem" },
  { id: "business-goal", label: "Goal" },
  { id: "decision-1", label: "WCAG foundations" },
  { id: "decision-2", label: "Assessment modal" },
  { id: "decision-3", label: "Login modal" },
  { id: "decision-4", label: "Variants & layout" },
  { id: "documentation", label: "Documentation" },
  { id: "reflections", label: "Reflections" },
];

function Section({ id, children, className = space.section }: { id?: string; children: React.ReactNode; className?: string }) {
  return (
    <section id={id ? `cs-${id}` : undefined} className={`scroll-mt-[72px] ${className}`}>
      {children}
    </section>
  );
}

function Head({ eyebrow, children }: { eyebrow: string; children?: React.ReactNode }) {
  return (
    <>
      <p className={type.eyebrow}>{eyebrow}</p>
      {children && <h2 className={`${type.heading} ${space.eyebrow}`}>{children}</h2>}
    </>
  );
}

/** The 20px intro line under a decision heading (Figma: Regular 20). */
const Lead = ({ children }: { children: React.ReactNode }) => <p className={`${type.body} ${space.text}`}>{children}</p>;

function Figure({ src, w, h, alt, caption, className = space.media }: { src: string; w: number; h: number; alt: string; caption: string; className?: string }) {
  return (
    <figure className={className}>
      <Swipe label={caption} min={864}>
        <MysteryAnnotations src={src} alt={alt} w={w} h={h} />
      </Swipe>
      <figcaption className={`${type.caption} ${space.caption} text-center`}>{caption}</figcaption>
    </figure>
  );
}

function Outcome({ label = "Outcome", children }: { label?: string; children: React.ReactNode }) {
  return (
    <p className={`${space.media} rounded-[8px] bg-[#324cd5]/[0.05] px-6 py-6 type-body-s text-[#1e1e1e] md:px-8 md:py-7`}>
      <b className="font-semibold uppercase">{label}:</b> {children}
    </p>
  );
}

// "User impact" and "Business impact" cards from the Problem panel: chunky outlined cards with a hard black shadow.
const card = "rounded-[16px] border-[3px] border-[#111] shadow-[8px_8px_0_#000]";
function ImpactCards() {
  const userText = (
    <>
      Teachers and students with disabilities face challenges <b className="font-bold">navigating the platform, accessing resources and completing everyday tasks.</b>
    </>
  );
  const label = "font-body text-[14px] font-medium leading-[20px] text-[#393f5e]";
  return (
    <div className={`${space.media} surface-gray overflow-hidden`}>
      {/* Desktop: the overlapping composition from Figma, scaled to the column. */}
      <div className="hidden md:block">
        <Fit w={1008} h={433}>
          <div className="relative" style={{ width: 1008, height: 433 }}>
            <p className={`${label} absolute`} style={{ left: 136, top: 30 }}>User impact</p>
            <div className={`${card} absolute flex items-center bg-[#cbaff6] px-11`} style={{ left: 136, top: 62, width: 386, height: 236 }}>
              <p className="font-body text-[20px] leading-[28px] text-[#111]">{userText}</p>
            </div>
            <p className={`${label} absolute`} style={{ left: 552, top: 105 }}>Business impact</p>
            <div className={`${card} absolute bg-[#ffdf41] pl-[18px] pt-[30px]`} style={{ left: 472, top: 137, width: 353, height: 216 }}>
              <p className="font-body text-[64px] font-semibold leading-none tracking-[-0.01em] text-[#111]">$4.78M</p>
              <p className="mt-[30px] w-[311px] font-body text-[20px] leading-[28px] text-[#111]">in potential subscription renewals associated with this initiative</p>
            </div>
          </div>
        </Fit>
      </div>
      {/* Phones: the two cards stacked. */}
      <div className="space-y-8 p-6 pr-8 md:hidden">
        <div>
          <p className={label}>User impact</p>
          <div className={`${card} mt-2 bg-[#cbaff6] px-6 py-7`}>
            <p className="font-body text-[length:var(--fs-body-l)] leading-[1.45] text-[#111]">{userText}</p>
          </div>
        </div>
        <div>
          <p className={label}>Business impact</p>
          <div className={`${card} mt-2 bg-[#ffdf41] px-6 py-7`}>
            <p className="font-body text-[length:var(--fs-metric)] font-semibold leading-none text-[#111]">$4.78M</p>
            <p className="mt-4 font-body text-[length:var(--fs-body-l)] leading-[1.45] text-[#111]">in potential subscription renewals associated with this initiative</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function MysteryScience() {
  return (
    <HomeFooter paper="white">
      <main className="bg-white">
        <RailSideNav sections={nav} />

        {/* Hero: Harshita's film, full width. */}
        <section className="relative w-full overflow-hidden bg-[#f3f2ee]" style={{ aspectRatio: "1440 / 779" }}>
          <video
            src={`${VID}/hero.mp4`}
            poster={`${IMG}/hero-poster.jpg`}
            autoPlay
            loop
            muted
            playsInline
            aria-label="MysteryEd accessible design system film"
            className="absolute inset-0 h-full w-full object-cover"
          />
        </section>

        <div className="cs-page">
          {/* Overview */}
          <Section id="overview" className="cs-overview pt-12 md:pt-16">
            <div className="min-w-0">
              <h1 className={type.title}>Discovery Education</h1>
              <p className={`${type.lead} mt-5`}>
                <b>MysteryEd</b> is an educational platform by Discovery Education that provides science and writing learning resources for teachers and students. To meet evolving accessibility requirements and protect <b>$4.78M in subscription renewals</b>, the business needed to bring its existing product closer to WCAG 2.2 AA compliance.
              </p>
              <p className={`${type.lead} mt-4`}>
                I conducted an accessibility audit to identify compliance gaps, redesigned <b>17+ UI components</b>, created <b>~60 page templates</b>, reduced component variants by <b>36%</b>, and documented accessibility guidelines.
              </p>
              <a href="#cs-decision-1" className="mt-8 inline-flex h-10 items-center rounded-full bg-[#0071bc] px-5 type-body-s font-semibold text-white transition-colors hover:bg-[#005f9e]">
                Jump to solution
              </a>
            </div>
            <dl className="type-body-s space-y-6 text-[#3d3d3d] min-w-0">
              {[
                ["Status", ["Ongoing rollout"]],
                ["Role", ["Product Design Intern,", "Design Systems"]],
                ["Timeline", ["2 months"]],
                ["Team", ["1 Product Manager", "3 Product Designers"]],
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
                ["AA", "WCAG 2.2 accessibility standards addressed"],
                ["17+", "UI components redesigned"],
                ["36%", "Fewer variants to navigate and maintain"],
              ].map(([n, l]) => (
                <div key={n} className="surface-gray flex flex-col items-center px-6 py-8 text-center md:py-10">
                  <p className={type.metric}>{n}</p>
                  <p className={`${type.subheading} mx-auto mt-4 max-w-[240px] font-medium text-[#393f5e]`}>{l}</p>
                </div>
              ))}
            </div>
          </Section>

          {/* The problem */}
          <Section id="problem">
            <Head eyebrow="The problem">Accessibility gaps in MysteryEd&apos;s design system limited access to learning resources for users with disabilities and posed a risk to subscription renewals.</Head>
            <p className={`${type.body} ${space.text}`}>Many UI elements did not meet WCAG requirements, and documentation lacked accessibility guidelines.</p>
            <ImpactCards />
          </Section>

          {/* Business goal */}
          <Section id="business-goal">
            <Head eyebrow="Business goal">Address accessibility barriers at scale by creating accessible, consistent, and reusable design patterns.</Head>
          </Section>

          {/* Divider into the decisions */}
          <div className={`${space.section} flex items-center gap-6`} role="separator" aria-label="Key design decisions">
            <span className="h-px flex-1 bg-black/15" />
            <span className="type-h3 text-[#1e1e1e]">Key design decisions</span>
            <span className="h-px flex-1 bg-black/15" />
          </div>

          {/* Decision 1 */}
          <Section id="decision-1" className="mt-20 md:mt-[100px]">
            <Head eyebrow="Key design decision 1">Embedding WCAG 2.2 principles into components &amp; foundations</Head>
            <Figure
              src={`${IMG}/hyperlinks.png`}
              w={2016}
              h={850}
              alt="Before: eight hyperlink styles, some with no underline and some told apart only by color. After: three rows of underlined regular and bold links inside a component border."
              caption="Standardizing hyperlinks and tertiary buttons"
            />
            <Figure
              src={`${IMG}/selection-controls.png`}
              w={2016}
              h={952}
              alt="Before: radio buttons and checkboxes with 2.45:1 contrast, ambiguous selected states and red-only errors. After: a component set of radios and checkboxes with 4.64:1 and 3.94:1 contrast, checkmarks, error messages and larger tap targets."
              caption="Addressing accessibility and usability gaps in checkboxes and radio buttons"
              className={space.block}
            />
            <Outcome>Removes accessibility barriers for users and reduces compliance-related risk at scale.</Outcome>
          </Section>

          {/* Decision 2 */}
          <Section id="decision-2">
            <Head eyebrow="Key design decision 2">Rethinking modal hierarchy to help teachers prioritize actions</Head>
            <Lead>Migrating the assessment modal revealed broader usability issues that component-level accessibility fixes alone wouldn&apos;t address.</Lead>
            <Figure
              src={`${IMG}/assessment-modal.png`}
              w={2016}
              h={1104}
              alt="Before: an assessments modal led by an outdated Google Forms promo, with every lesson's assessment and answer key as competing primary buttons. After: one unit assessment action, lesson assessments under their own heading and Google Forms moved to the bottom."
              caption="Establishing a clearer action hierarchy in assessment modals"
            />
            <div className={space.block}>
              <p className={type.eyebrow}>Iterations</p>
              <p className={`${type.body} ${space.eyebrow}`}>Could changing the button styles alone improve the action hierarchy?</p>
              <Figure
                src={`${IMG}/assessment-iterations.png`}
                w={2016}
                h={1094}
                alt="Three modal explorations using primary buttons, chips and secondary buttons, each with a note on why it was set aside."
                caption="Evaluating existing component patterns before introducing new ones."
              />
            </div>
            <Outcome>Helps teachers find relevant assessments faster, encouraging greater adoption and utilization of existing learning resources.</Outcome>
          </Section>

          {/* Decision 3 */}
          <Section id="decision-3">
            <Head eyebrow="Key design decision 3">Migrating login modals to clarify action hierarchy and separate user journeys</Head>
            <Lead>Migrating the login modal to the updated design system presented an opportunity to improve the relationship between login, password recovery, and account creation.</Lead>
            <Figure
              src={`${IMG}/login-modal.png`}
              w={2016}
              h={1104}
              alt="Before: a login modal where signup and password recovery are small links beside a small login button. After: signup above the form, a full-width login button and password recovery directly below it."
              caption="Improving the discoverability of login, signup, and password recovery actions."
            />
            <Outcome>Reduces friction in account access and improves signup discoverability, supporting user acquisition and engagement.</Outcome>
          </Section>

          {/* Decision 4 */}
          <Section id="decision-4">
            <Head eyebrow="Key design decision 4">Managing high-variant components with token-driven controls and simplifying responsive behavior to reduce maintenance effort</Head>
            <Lead>The existing library relied on redundant variants and rigid layout properties, making components harder to maintain and reuse across page layouts.</Lead>
            <Figure
              src={`${IMG}/variants.png`}
              w={2016}
              h={1188}
              alt="The content block component before, with 22 variants, and after, with 14 variants controlled by type, alignment, heading and toggle properties."
              caption="Reducing component complexity with configurable properties"
            />
            <figure className={space.block}>
              <video
                src={`${VID}/responsive-behavior.mp4`}
                poster={`${IMG}/responsive-poster.jpg`}
                autoPlay
                loop
                muted
                playsInline
                aria-label="A page template resizing from desktop to narrow widths while its components keep their layout"
                className="block aspect-video h-auto w-full rounded-[8px] border border-black/10 bg-[#f8f8f8] object-cover"
              />
              <figcaption className={`${type.caption} ${space.caption} text-center`}>Fixing responsive behavior by refining component sizing and layout properties</figcaption>
            </figure>
            <Outcome label="Impact">Reduced component variants by 36%, simplifying maintenance and reducing the need for page-specific engineering fixes.</Outcome>
          </Section>

          {/* Documentation */}
          <Section id="documentation">
            <Head eyebrow="Documentation">Accessibility guidelines beyond built-in component behavior</Head>
            <Lead>
              While accessible defaults were built directly into components, documentation plays a critical role in ensuring accessibility is applied consistently across projects. I worked on introducing dedicated accessibility and usage guidelines in Figma and Lookbook, helping designers and developers apply components consistently and prevent recurring accessibility issues.
            </Lead>
          </Section>

          {/* Reflections */}
          <Section id="reflections">
            <Head eyebrow="Reflections" />
            {/* Laid out like the Discovery Education reflections: number, title, text, then the sketch if there is one. */}
            {[
              {
                title: "Accessibility is not an “add-on”",
                body: "It's a fundamental part of good, inclusive design, and now also a legal requirement in many regions and a single accessibility issue in a reusable component can create barriers across dozens of pages.",
                img: { src: "visible-focus.png", alt: "Sketch: without a visible focus ring, a keyboard user tabbing through Back, Next and Skip asks which button they are on; with visible focus, Next is clearly outlined." },
              },
              {
                title: "Documentation is part of the design process",
                body: "Designing reusable components alone doesn't guarantee consistency. I learned that documenting usage guidelines alongside the design process helps reduce ambiguity and prevent inconsistencies as the system grows.",
              },
              {
                title: "Fewer choices can make a system more flexible.",
                body: "As the component library grew, subtle differences between variants made it harder to determine which one to use. Consolidating overlapping variants reduced the number of decisions designers had to make and gave each remaining variant a clearer purpose.",
                img: { src: "buttons-by-purpose.png", alt: "Sketch: six overlapping Save button variants tangled together (“Do we really need another variant?”) next to three buttons by purpose: primary Save, secondary Cancel and a tertiary Learn more link." },
              },
            ].map((r, i) => (
              <div key={r.title} className={i === 0 ? "mt-6" : space.block}>
                <p className={`${type.caption} text-[#6e6e6e]`}>{String(i + 1).padStart(2, "0")}</p>
                <h3 className={`${type.subheading} ${space.eyebrow}`}>{r.title}</h3>
                <p className={`${type.body.replace("measure", "")} ${space.text} text-pretty`}>{r.body}</p>
                {r.img && (
                  <figure className={space.media}>
                    <Image src={`${IMG}/reflections/${r.img.src}`} alt={r.img.alt} width={2016} height={678} sizes="(min-width: 1048px) 1008px, 100vw" className="h-auto w-full rounded-[8px]" />
                  </figure>
                )}
              </div>
            ))}
          </Section>
        </div>

        <NextStory current="mysteryscience" />
      </main>
    </HomeFooter>
  );
}
