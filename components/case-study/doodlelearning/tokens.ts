/** Text keeps to the centred 8-of-12 reading column (Figma grid); media can use the full 1200 grid. */
const col = "max-w-[var(--text-max)]"; // text shares the left edge with media, capped for line length

// One set of text, spacing and surface styles for the Discovery Education case study, so every section reads the
// same way. Type sizes follow the Bloom case study's tokens (components/case-study/bloom/tokens.ts) so the two pages
// match; spacing is an 8px scale. Sizes come from the site type scale in app/globals.css (Figma UI Kit › Typography).

export const type = {
  /** Page title (h1). */
  title: "type-h1 text-[#1e1e1e]",
  /** Small all-caps label above a section. */
  eyebrow: `type-h3 text-[#6e6e6e] ${col}`,
  /** Section statement (h2). */
  heading: `type-h2 text-[#1e1e1e] ${col}`,
  /** Smaller headings inside a section (h3). */
  subheading: `type-body-l font-semibold text-[#1e1e1e] ${col}`,
  /** Running text; spans the full column like the headings. */
  body: `type-body-m text-[#3d3d3d] [&_b]:font-semibold [&_b]:text-[#1e1e1e] ${col}`,
  /** Lead paragraphs in the overview. Figma Body/l. */
  lead: "type-body-l text-[#3d3d3d] [&_b]:font-semibold [&_b]:text-[#1e1e1e]",
  /** Text inside cards and notes. */
  small: "type-body-s",
  /** Under every image, video and diagram. */
  caption: "type-body-xs text-[#6a6a6a]",
  /** Big numbers. */
  stat: "font-body font-medium leading-none tracking-[-0.02em] text-[#324cd5]",
  /** Figma Metric: Medium 64 / 72 (48 / 56 on phones). */
  metric: "type-metric text-[#324cd5]",
} as const;

export const space = {
  /** Between top-level sections. */
  section: "section-gap",
  /** Between blocks inside a section (a diagram, a demo, a result). */
  block: "mt-12",
  /** Eyebrow to its heading. */
  eyebrow: "mt-3",
  /** Heading to text, or paragraph to paragraph. */
  text: "mt-4",
  /** Text to an image, demo or quote. */
  media: "mt-6 md:mt-8",
  /** Image to its caption. */
  caption: "mt-3",
} as const;

export const surface = {
  /** Every image panel, demo and placeholder: same corner, same grey. */
  panel: "overflow-hidden rounded-[16px] bg-[#f6f6f6]",
  /** Pale red card for a problem (Before). */
  red: "rounded-[12px] bg-[#f8ddd8] px-4 py-3 text-[#6e211b]",
  /** A change (After): plain dark text, no card. Its key words get the green highlighter (`note.mark`). */
  green: "text-[#2b2b2b]",
} as const;

/** Notes beside the phones: 2px smaller than running card text, per Harshita's Figma annotations. */
export const note = {
  text: "font-body text-[13px] leading-[1.5] md:text-[14px]",
  /** Bold words on a thick green highlighter stroke. */
  mark: "font-semibold text-[#1e1e1e] [background:linear-gradient(transparent_58%,#c9efb2_58%,#c9efb2_92%,transparent_92%)] [box-decoration-break:clone]",
} as const;

/** Every phone frame: 16px outer corner. */
export const phone = { outer: "rounded-[16px]", inner: "rounded-[9px]" } as const;

/** Before / After labels, used on the flow diagrams and the prototype demos alike. */
export const phase = {
  label: "font-body text-[13px] font-bold uppercase leading-none tracking-[0.12em]",
  before: "text-[#b0463b]",
  after: "text-[#3f8a2a]",
} as const;
