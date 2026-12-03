// One set of text, spacing and surface styles for the Discovery Education case study, so every section reads the
// same way. Type sizes follow the Bloom case study's tokens (components/case-study/bloom/tokens.ts) so the two pages
// match; spacing is an 8px scale.

export const type = {
  /** Page title (h1). */
  title: "font-body text-[32px] font-bold leading-[1.15] tracking-[-0.02em] text-[#1e1e1e] md:text-[40px]",
  /** Small all-caps label above a section. */
  eyebrow: "font-body text-[13px] font-semibold uppercase leading-none tracking-[0.12em] text-[#7a7a7a]",
  /** Section statement (h2). */
  heading: "font-body text-[22px] font-semibold leading-[1.4] tracking-[-0.011em] text-[#1e1e1e] md:text-[26px]",
  /** Smaller headings inside a section (h3). */
  subheading: "font-body text-[18px] font-semibold leading-[1.4] text-[#1e1e1e] md:text-[20px]",
  /** Running text; spans the full column like the headings. */
  body: "font-body text-[16px] leading-[1.6] text-[#3d3d3d] md:text-[18px] [&_b]:font-semibold [&_b]:text-[#1e1e1e]",
  /** Text inside cards and notes. */
  small: "font-body text-[15px] leading-[1.5] md:text-[16px]",
  /** Under every image, video and diagram. */
  caption: "font-body text-[14px] leading-[1.5] text-[#6a6a6a] md:text-[16px]",
  /** Big numbers. */
  stat: "font-body font-semibold leading-none tracking-[-0.03em] text-[#324cd5]",
} as const;

export const space = {
  /** Between top-level sections. */
  section: "mt-24 md:mt-32",
  /** Between blocks inside a section (a diagram, a demo, a result). */
  block: "mt-14 md:mt-20",
  /** Eyebrow to its heading. */
  eyebrow: "mt-3",
  /** Heading to text, or paragraph to paragraph. */
  text: "mt-4",
  /** Text to an image, demo or quote. */
  media: "mt-8 md:mt-10",
  /** Image to its caption. */
  caption: "mt-4",
} as const;

export const surface = {
  /** Every image panel, demo and placeholder: same corner, same grey. */
  panel: "overflow-hidden rounded-[16px] bg-[#f6f6f6]",
  /** Pale red card for a problem (Before). */
  red: "rounded-[16px] bg-[#f8ddd8] px-6 py-5 text-[#6e211b]",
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
