# Bloom case study: design system

The Bloom page (`/bloom`) follows Harshita's "Case Study - Emotional Design" frame in the Portfolio Final Revamp
Figma file. Tokens live in `components/case-study/bloom/tokens.ts`, icons in `components/icons/BloomIcons.tsx`,
round-screen mockups in `components/case-study/bloom/CharmScreen.tsx`, and copy in `content/case-studies/bloom.ts`.

## Type (Raleway)

| Token | Use | Desktop (mobile) |
| --- | --- | --- |
| `title` | Page title, the only `h1` | Bold 36 (30) |
| `eyebrow` | All-caps label above a section | Light 14, +0.1px |
| `heading` | Section statement (`h2`) | SemiBold 24 (20), line height 1.5 |
| `subheading` | Card and sticky-note titles (`h3`) | Bold 24 (20) |
| `body` | Running text | Regular 18 (16), 1.5 |
| `small` | Text inside cards | Regular 16 (15), 1.5 |
| `caption` | Caption under every image and diagram | Medium 18 (16), #393f5e |
| `quote` | Thought callouts and user quotes | Italic 18 (16) |
| `stat` | Big numbers | SemiBold 72 (56), -3px |
| `note` | Before/after notes | Regular 14 / 19.5 |

## Spacing (4 px base, 8 px rhythm)

| Relationship | Space |
| --- | --- |
| Section → section | 80 (64 on mobile) |
| Eyebrow → heading | 16 |
| Heading → image | 24 |
| Image → caption | 12 |
| Card padding, grid gutter | 24 |
| Callout padding | 24 × 32 |

Content sits in Figma's 1046 px column. On screens 1280 px and wider a slim section rail sits in the left margin
(labels open on hover or keyboard focus); smaller screens use the site's floating section pill.

## Colour and contrast (WCAG 2.2 AA)

| Pair | Ratio |
| --- | --- |
| Captions `#393f5e` on white | 10.3:1 |
| Eyebrows `#6e6e6e` on white (was `#898989`, 3.5:1) | 5.1:1 |
| Red gaps `#d61f1f` on `#f8f8f8` (was `#ff2e2e`, 3.5:1) | 4.9:1 |
| Green changes `#327a27` on `#fafafa` | 5.1:1 |
| White on the blue pill `#3a60fe` | 4.9:1 |
| Sticky-note text `#292a27` on `#ffeb9c` | 12.1:1 |

## Accessibility checklist

- One `h1`; every section has an `h2` (visually hidden where the design only shows an eyebrow).
- Content images have descriptive alt text; round-screen mockups are drawn in code with a text description.
- The Bloom film starts muted when half of it is on screen, pauses when scrolled away, never autoplays with reduced motion, stays paused once paused by hand, and has visible sound, pause/play and full-screen buttons.
- Links and buttons have visible focus rings; the citation link says it opens a new tab.

## Icons

26 sticker-style icons after the thought-bubble reference: a 32 px grid, bold 2.25 outlines around white-filled
shapes, round caps, a soft blob behind (`--icon-tint`) and pink sparks (`--icon-accent`). The thought bubble marks
every callout; the recovery-apps card uses the set as app icons. Use `<BloomIcon name="thought" />`; pass `title` only
when the icon carries meaning without nearby text.
