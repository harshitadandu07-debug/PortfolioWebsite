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

/** Text keeps to the centred 8-of-12 reading column (Figma grid); media can use the full 1200 grid. */
const col = "max-w-[var(--text-max)]"; // text shares the left edge with media, capped for line length

/* ── Type scale (Raleway, the site's body face) ──────────────────────────────────────────────────────────────────
   Mapped onto the site type scale in app/globals.css (Figma UI Kit › Typography, node 634:122). */
export const type = {
  /** Page title (h1). Figma: Bold 36. */
  title: "type-h1 text-black",
  /** Small all-caps label above a section. Figma: Light 14, +0.1px. */
  eyebrow: `type-h3 text-[#6e6e6e] ${col}`,
  /** Section statement (h2). Figma: SemiBold 24, 1.5. */
  heading: `type-h2 text-[#1e1e1e] ${col}`,
  /** Title of a part inside a chapter (h3), e.g. one iteration. SemiBold 22 (20). */
  blockTitle: `type-body-l font-semibold text-[#1e1e1e] ${col}`,
  /** Card and sticky-note titles (h3). Figma: Bold 24. */
  subheading: "type-h2 text-[#1e1e1e]",
  /** Running text. Figma: Regular 18. */
  body: `type-body-m text-[#3d3d3d] ${col}`,
  /** Text inside cards. Figma: Regular 16, 1.5. */
  small: "type-body-s text-[#1e1e1e]",
  /** Captions under every image, video and diagram. Figma: Medium 18 / 24, #393f5e. */
  caption: "type-body-xs font-medium text-[#393f5e]",
  /** Italic quotes and callouts. Figma: Italic 18, 1.5. */
  quote: "type-body-m italic text-[rgba(0,0,0,0.8)]",
  /** Big numbers. Figma: SemiBold 72, -3px. */
  stat: "type-metric text-black",
  /** Notes in the before/after cards. Figma: Regular 14 / 19.5. */
  note: "type-body-xs",
} as const;

/* ── Spacing (4 px base, 8 px rhythm) ───────────────────────────────────────────────────────────────────────────
     The page is a few chapters (Problem, TL;DR, Research, Iterations, Reflections). Each chapter opens with a hairline
     rule, an eyebrow and a heading, so the switch between chapters is obvious; parts inside a chapter sit closer.
     chapter → chapter 128 (96 on mobile) + rule + 80 (64) · part → part 80 (64) · eyebrow → heading 16
     heading → media 24 · media → caption 12 · card padding 24 · grid gutter 24 · callout padding 24 × 32 */
export const space = {
  chapter: "section-gap",
  part: "mt-12 md:mt-16",
  section: "mt-12 md:mt-16",
  eyebrowToHeading: "mt-4",
  headingToMedia: "mt-6",
  mediaToCaption: "mt-3",
  gutter: "gap-6",
} as const;

/* ── Layout ─────────────────────────────────────────────────────────────────────────────────────────────────────── */
export const layout = {
  /** The site grid: 1200 max content, 16 / 32 page margins (app/globals.css). */
  page: "page",
} as const;
