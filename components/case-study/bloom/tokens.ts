// Bloom case study design system.
//
// Taken from Harshita's "Case Study - Emotional Design" Figma frame (Portfolio Final Revamp file), so every title,
// heading, paragraph and caption on the page uses one of these styles and one of these gaps. Components import these
// strings instead of writing their own sizes. Rationale, contrast ratios and spacing rules: docs/bloom-design-system.md.

/* ── Colour ─────────────────────────────────────────────────────────────────────────────────────────────────────
   Every text/background pair meets WCAG 2.2 AA (4.5:1). Where a Figma colour fell short it was darkened slightly:
   eyebrows #898989 → #6e6e6e (5.1:1) and the red "what was missing" lines #ff2e2e → #d61f1f (4.9:1 on #f8f8f8). */
export const color = {
  ink: "#1e1e1e", //        titles                                  16.7:1
  body: "#3d3d3d", //       paragraphs                              10.9:1
  caption: "#393f5e", //    captions under media                    10.3:1
  muted: "#6e6e6e", //      eyebrows, stat descriptions              5.1:1
  blue: "#3a60fe", //       "Jump to Solution" pill (white text)     4.9:1
  pastel: "#e8f0ff", //     callout background (replaces the black-bordered boxes)
  panel: "#f8f8f8", //      grey panels and cards
  sticky: "#ffeb9c", //     research sticky notes
  red: "#d61f1f", //        gaps in current solutions                4.9:1
  green: "#327a27", //      "what I changed" text                    5.1:1
} as const;

/* ── Type scale (Raleway, the site's body face) ──────────────────────────────────────────────────────────────────
   Sizes step down on small screens only, so desktop matches Figma. */
export const type = {
  /** Page title (h1). Figma: Bold 36. */
  title: "font-body text-[30px] font-bold leading-[1.2] text-black md:text-[36px]",
  /** Small all-caps label above a section. Figma: Light 14, +0.1px. */
  eyebrow: "font-body text-[14px] font-light uppercase leading-[14px] tracking-[0.1px] text-[#6e6e6e]",
  /** Section statement (h2). Figma: SemiBold 24, 1.5. */
  heading: "font-body text-[20px] font-semibold leading-[1.5] tracking-[-0.011em] text-[#1e1e1e] md:text-[24px]",
  /** Title of a part inside a chapter (h3), e.g. one iteration. SemiBold 22 (20). */
  blockTitle: "font-body text-[20px] font-semibold leading-[1.4] tracking-[-0.011em] text-[#1e1e1e] md:text-[22px]",
  /** Card and sticky-note titles (h3). Figma: Bold 24. */
  subheading: "font-body text-[20px] font-bold leading-[1.25] tracking-[-0.011em] text-[#1e1e1e] md:text-[24px]",
  /** Running text. Figma: Regular 18. */
  body: "font-body text-[16px] leading-[1.5] text-[#3d3d3d] md:text-[18px]",
  /** Text inside cards. Figma: Regular 16, 1.5. */
  small: "font-body text-[15px] leading-[1.5] text-[#1e1e1e] md:text-[16px]",
  /** Captions under every image, video and diagram. Figma: Medium 18 / 24, #393f5e. */
  caption: "font-body text-[16px] font-medium leading-[1.5] text-[#393f5e] md:text-[18px] md:leading-[24px]",
  /** Italic quotes and callouts. Figma: Italic 18, 1.5. */
  quote: "font-body text-[16px] italic leading-[1.5] text-[rgba(0,0,0,0.8)] md:text-[18px]",
  /** Big numbers. Figma: SemiBold 72, -3px. */
  stat: "font-body text-[56px] font-semibold leading-none tracking-[-0.04em] text-black md:text-[72px]",
  /** Notes in the before/after cards. Figma: Regular 14 / 19.5. */
  note: "font-body text-[14px] leading-[19.5px]",
} as const;

/* ── Spacing (4 px base, 8 px rhythm) ───────────────────────────────────────────────────────────────────────────
     The page is a few chapters (Problem, TL;DR, Research, Iterations, Reflections). Each chapter opens with a hairline
     rule, an eyebrow and a heading, so the switch between chapters is obvious; parts inside a chapter sit closer.
     chapter → chapter 128 (96 on mobile) + rule + 80 (64) · part → part 80 (64) · eyebrow → heading 16
     heading → media 24 · media → caption 12 · card padding 24 · grid gutter 24 · callout padding 24 × 32 */
export const space = {
  chapter: "mt-24 border-t border-[rgba(0,0,0,0.1)] pt-16 md:mt-32 md:pt-20",
  part: "mt-16 md:mt-20",
  section: "mt-16 md:mt-20",
  eyebrowToHeading: "mt-4",
  headingToMedia: "mt-6",
  mediaToCaption: "mt-3",
  gutter: "gap-6",
} as const;

/* ── Layout ─────────────────────────────────────────────────────────────────────────────────────────────────────── */
export const layout = {
  /** The Figma content column is 1046 px; 24 px padding either side. */
  page: "mx-auto w-full max-w-[1094px] px-5 md:px-6",
} as const;
