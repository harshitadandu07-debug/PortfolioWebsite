// Bloom case study design system.
//
// One place for every type style, spacing step and colour the Bloom page uses, so headings, body copy and captions
// look the same in every section. Components import these strings instead of writing their own sizes.
// Full rationale (sizes, contrast ratios, spacing rules) lives in docs/bloom-design-system.md.

/* ── Colour ─────────────────────────────────────────────────────────────────────────────────────────────────────
   Every text/background pair below meets WCAG 2.2 AA (4.5:1 for body text). Ratios measured on the pairs noted. */
export const color = {
  ink: "#111111", //            titles on white                 18.9:1
  body: "#3d3d3d", //           body copy on white              10.9:1
  muted: "#5c5c5c", //          eyebrows + captions on white     6.7:1 (6.1:1 on the warm tint)
  teal: "#0d6b76", //           Bloom accent text on white       6.2:1 (5.5:1 on the teal tint)
  pink: "#c2255c", //           Bloom's limbs, used for emphasis 5.7:1
  night: "#071a1f", //          dark "charm" surfaces
  glow: "#9be7f1", //           accent text on night            12.8:1
  mist: "#c9dde0", //           body text on night              12.7:1
  tealTint: "#e6f4f5", //       light panels
  warmTint: "#f6f4ef", //       quiet panels (cards, figures)
} as const;

/* ── Type scale ─────────────────────────────────────────────────────────────────────────────────────────────────
   Display uses the site's display face (Reckless); everything else uses the body face (Raleway), as on the other
   case studies. Sizes step up at the md breakpoint only, so the rhythm stays predictable. Body copy is held to a
   ~68 character measure (max-w-[680px]). */
export const type = {
  /** Page title in the hero. One per page (h1). */
  display: "font-display text-[44px] font-medium leading-[1.02] tracking-[-0.01em] md:text-[56px] lg:text-[72px]",
  /** Short line under the display title. */
  lead: "font-body text-[18px] font-medium leading-[1.5] md:text-[22px]",
  /** Small all-caps label above every section title. */
  eyebrow: "font-body text-[13px] font-semibold uppercase leading-[1.2] tracking-[0.12em] md:text-[14px]",
  /** Section title (h2). */
  title: "font-body text-[26px] font-semibold leading-[1.2] tracking-[-0.005em] text-[#111111] md:text-[34px]",
  /** Sub-section or card title (h3). */
  subtitle: "font-body text-[19px] font-semibold leading-[1.35] text-[#111111] md:text-[22px]",
  /** Running text. */
  body: "font-body text-[16px] leading-[1.65] text-[#3d3d3d] md:text-[18px] [&_b]:font-semibold [&_b]:text-[#111111]",
  /** Smaller text inside cards and lists. */
  small: "font-body text-[15px] leading-[1.55] text-[#3d3d3d] md:text-[16px]",
  /** Image and video captions (figcaption). */
  caption: "font-body text-[14px] leading-[1.5] text-[#5c5c5c] [&_b]:font-semibold [&_b]:text-[#3d3d3d]",
  /** Big numbers in the stat row. */
  stat: "font-display text-[56px] font-medium leading-none md:text-[72px]",
  /** Pull quote. */
  quote: "font-display text-[28px] font-medium leading-[1.2] md:text-[40px]",
} as const;

/* ── Spacing ────────────────────────────────────────────────────────────────────────────────────────────────────
   4px base, 8px rhythm. Each gap has one job, so the same relationship always gets the same space:
     eyebrow → title 12 · title → body 16 · paragraph → paragraph 16 · text → media 40 (48 on md)
     media → caption 12 · card padding 24 (32 on md) · grid gutter 16 (24 on md)
     section → section 96 (144 on md) · hero → first section 64 (96 on md) */
export const space = {
  eyebrowToTitle: "mt-3",
  titleToBody: "mt-4",
  stack: "space-y-4",
  textToMedia: "mt-10 md:mt-12",
  mediaToCaption: "mt-3",
  cardPad: "p-6 md:p-8",
  gutter: "gap-4 md:gap-6",
  section: "mt-24 md:mt-36",
} as const;

/* ── Layout ─────────────────────────────────────────────────────────────────────────────────────────────────────── */
export const layout = {
  /** Outer page column for media and grids (matches the other case studies, leaving room for the side nav). */
  page: "mx-auto w-full max-w-[1056px] px-5 md:px-6",
  /** Reading column for text. */
  prose: "max-w-[680px]",
  /** Rounded corner used by every card and figure. */
  radius: "rounded-[16px]",
} as const;
