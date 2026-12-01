# Bloom case study: design system

The Bloom page (`/bloom`) is built from one set of tokens so every section looks the same. Tokens live in
`components/case-study/bloom/tokens.ts`; icons in `components/icons/BloomIcons.tsx`; copy in
`content/case-studies/bloom.ts`.

## Type

| Token | Use | Mobile → desktop |
| --- | --- | --- |
| `display` | Page title (the only `h1`) | Reckless 44 → 72 px, line height 1.02 |
| `lead` | Line under the title | Raleway Medium 18 → 22 px, 1.5 |
| `eyebrow` | Label above each section title | Raleway SemiBold 13 → 14 px, caps, +0.12em |
| `title` | Section title (`h2`) | Raleway SemiBold 26 → 34 px, 1.2 |
| `subtitle` | Sub-section and card titles (`h3`) | Raleway SemiBold 19 → 22 px, 1.35 |
| `body` | Running text | Raleway 16 → 18 px, 1.65, max 680 px wide (~68 characters) |
| `small` | Text inside cards and lists | Raleway 15 → 16 px, 1.55 |
| `caption` | `figcaption` under every image and video | Raleway 14 px, 1.5 |
| `stat` / `quote` | Big numbers, the "How might we" line | Reckless |

Sizes only step up at the `md` breakpoint (768 px) so the rhythm stays predictable.

## Spacing (4 px base, 8 px rhythm)

| Relationship | Space |
| --- | --- |
| Eyebrow → title | 12 |
| Title → body, paragraph → paragraph | 16 |
| Text → image or grid | 40 (48 on desktop) |
| Image → caption | 12 |
| Card padding | 24 (32 on desktop) |
| Grid gutter | 16 (24 on desktop) |
| Section → section | 96 (144 on desktop) |

Content sits in a 1056 px column (as on the other case studies) with 20 px (24 px desktop) side padding; text is held to 680 px.

## Colour and contrast (WCAG 2.2 AA)

| Pair | Ratio |
| --- | --- |
| Body `#3d3d3d` on white | 10.9:1 |
| Caption / eyebrow `#5c5c5c` on white | 6.7:1 (6.1:1 on `#f6f4ef`) |
| Accent `#0d6b76` on white | 6.2:1 (5.5:1 on `#e6f4f5`) |
| Pink `#c2255c` on white | 5.7:1 |
| Glow `#9be7f1` on night `#071a1f` | 12.8:1 |
| Mist `#c9dde0` on night | 12.7:1 |

## Accessibility checklist

- One `h1`, then `h2` per section and `h3` inside, in order; sections are labelled by their headings.
- Every content image has descriptive alt text; decorative images and icons are hidden from screen readers.
- Every figure has a visible caption.
- The concept film has sound, so it never autoplays: it uses native controls with a poster and `preload="none"`.
- Buttons and links have visible focus rings and are at least 44 px tall.
- Smooth scrolling and hover zooms respect `prefers-reduced-motion`.

## Icons

26 sticker-style icons (after the thought-bubble reference): a 32 px grid, bold 2.25 outlines around white-filled shapes, round caps, a soft off-centre blob behind
(`--icon-tint`) and small "spark" marks in the accent (`--icon-accent`). Use `<BloomIcon name="pause" />`;
pass `title` only when the icon carries meaning without nearby text.

`pause` `breath` `observe` `paths` `heartMend` `phoneUrge` `chat` `memory` `pin` `flame` `leaf` `moon` `lattice`
`shieldHeart` `mic` `charm` `tap` `people` `bulb` `checkIn` `bloom` `thought` `drift` `sparkle` `grid` `film`
