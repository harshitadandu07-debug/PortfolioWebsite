// Bloom icon library.
//
// Sticker-style icons made for the Bloom case study, following Harshita's thought-bubble reference: bold dark
// outlines around white-filled shapes. Every icon shares one grammar so the set reads as a family:
//   • 32 × 32 grid, 2.25 stroke, round caps and joins, outlines in currentColor, shapes filled with var(--icon-fill)
//   • a soft, off-centre "blob" behind the drawing (var(--icon-tint)), like a highlighter swipe
//   • a few "spark" ticks or dots in the accent colour (var(--icon-accent)) that give each icon a bit of feeling
// Icons are decorative by default (aria-hidden). Pass `title` when an icon carries meaning on its own.

import type { CSSProperties, ReactNode } from "react";

const BLOB = "M9 6.5c4-2.6 11-2.9 15.3.4 4.2 3.3 4.6 10.2 2 14.8-2.6 4.7-8.3 7.5-13.4 6.3C7.8 26.8 3.9 22.5 3.6 17.6 3.3 12.7 5 9.1 9 6.5z";

const Blob = ({ rotate = 0, dx = 1.5, dy = 1.5 }: { rotate?: number; dx?: number; dy?: number }) => (
  <path d={BLOB} fill="var(--icon-tint, #cdeef3)" stroke="none" transform={`translate(${dx} ${dy}) rotate(${rotate} 16 16)`} />
);

const Accent = ({ children }: { children: ReactNode }) => <g stroke="var(--icon-accent, #c2255c)">{children}</g>;
const Dot = ({ cx, cy, r = 1.1, accent = false }: { cx: number; cy: number; r?: number; accent?: boolean }) => (
  <circle cx={cx} cy={cy} r={r} fill={accent ? "var(--icon-accent, #c2255c)" : "currentColor"} stroke="none" />
);

const icons = {
  /** Pause before the decision (the S in STOP). */
  pause: (
    <>
      <Blob rotate={-12} />
      <circle cx="16" cy="16" r="9" fill="var(--icon-fill, #fff)" />
      <path d="M13.5 12.5v7M18.5 12.5v7" />
      <Accent>
        <path d="M26.6 9.2c.9 1.6 1.4 3.4 1.4 5.3M24.6 5.8l1-1.4M5.3 22.6c-.9-1.5-1.4-3.2-1.4-5" />
      </Accent>
    </>
  ),
  /** Breathe (the T in STOP). */
  breath: (
    <>
      <Blob rotate={20} dx={0} />
      <path d="M4.5 12.5h13.5a3.6 3.6 0 1 0-3.6-3.6" />
      <path d="M4.5 17.5h18a3.6 3.6 0 1 1-3.6 3.6" />
      <path d="M4.5 22.5h7" />
      <Accent>
        <path d="M24.5 11.2l2.6-1M25.4 15l2.8.2" />
      </Accent>
    </>
  ),
  /** Observe what you are feeling (the O in STOP). */
  observe: (
    <>
      <Blob rotate={40} />
      <path fill="var(--icon-fill, #fff)" d="M3.8 17s4.6-7.5 12.2-7.5S28.2 17 28.2 17s-4.6 7.5-12.2 7.5S3.8 17 3.8 17z" />
      <circle cx="16" cy="17" r="3.6" />
      <Dot cx={17.2} cy={15.8} r={0.9} />
      <Accent>
        <path d="M16 3.5V6M9.6 5l1.1 2.3M22.4 5l-1.1 2.3" />
      </Accent>
    </>
  ),
  /** Proceed mindfully: three equally weighted paths. */
  paths: (
    <>
      <Blob rotate={-30} dy={0} />
      <path d="M16 27.5v-7.5" />
      <path d="M16 20c0-4.5-6.5-5-6.5-11.5" />
      <path d="M16 20V7.5" />
      <path d="M16 20c0-4.5 6.5-5 6.5-11.5" />
      <Dot cx={9.5} cy={6.2} r={1.7} accent />
      <Dot cx={16} cy={5.2} r={1.7} accent />
      <Dot cx={22.5} cy={6.2} r={1.7} accent />
    </>
  ),
  /** Heartbreak, gently mended. */
  heartMend: (
    <>
      <Blob rotate={10} />
      <path fill="var(--icon-fill, #fff)" d="M16 26.5s-10.5-6.4-10.5-13.4a5.6 5.6 0 0 1 10.5-2.8 5.6 5.6 0 0 1 10.5 2.8c0 7-10.5 13.4-10.5 13.4z" />
      <path d="M16 10.3l-2.2 4.2 3.2 2.6-2.1 3.8" />
      <Accent>
        <path d="M12.6 13.4l2.4.9M14.9 18.4l2.6.6" />
      </Accent>
    </>
  ),
  /** The urge to reach out: a buzzing phone. */
  phoneUrge: (
    <>
      <Blob rotate={-20} />
      <rect x="10" y="4.5" width="12" height="23" rx="3" fill="var(--icon-fill, #fff)" />
      <path d="M14.5 7.5h3M14 23.5h4" />
      <path d="M13.5 13.5h5M13.5 17h3" />
      <Accent>
        <path d="M6.5 11l-2.3-1.2M6 16H3.5M6.5 21l-2.3 1.2M25.5 11l2.3-1.2M26 16h2.5M25.5 21l2.3 1.2" />
      </Accent>
    </>
  ),
  /** Messages left on read. */
  chat: (
    <>
      <Blob rotate={15} dx={0} />
      <path fill="var(--icon-fill, #fff)" d="M5.5 9.5A3.5 3.5 0 0 1 9 6h14a3.5 3.5 0 0 1 3.5 3.5V18a3.5 3.5 0 0 1-3.5 3.5h-8.5l-5.5 5v-5H9A3.5 3.5 0 0 1 5.5 18z" />
      <Dot cx={11.5} cy={13.8} r={1.3} />
      <Dot cx={16} cy={13.8} r={1.3} />
      <Dot cx={20.5} cy={13.8} r={1.3} accent />
    </>
  ),
  /** A memory resurfacing. */
  memory: (
    <>
      <Blob rotate={-8} />
      <g transform="rotate(-8 16 16)">
        <rect x="7" y="4.5" width="18" height="23" rx="2" fill="var(--icon-fill, #fff)" />
        <path d="M9.5 7.5h13v12h-13z" />
        <path d="M9.5 17l4-3.4 3 2.4 2-1.5 4 3" />
      </g>
      <Accent>
        <path d="M26.5 5.5l1.2-1.6M28 9.5h2" />
      </Accent>
    </>
  ),
  /** Location sharing. */
  pin: (
    <>
      <Blob rotate={25} />
      <path fill="var(--icon-fill, #fff)" d="M16 27.5s-8.5-7.6-8.5-14a8.5 8.5 0 0 1 17 0c0 6.4-8.5 14-8.5 14z" />
      <circle cx="16" cy="13.5" r="3.2" />
      <Accent>
        <path d="M5 26.5c2-.9 4.2-1.3 6-1.3M27 26.5c-2-.9-4.2-1.3-6-1.3" />
      </Accent>
    </>
  ),
  /** Streak pressure. */
  flame: (
    <>
      <Blob rotate={-15} />
      <path fill="var(--icon-fill, #fff)" d="M16 27.5c-4.5 0-7.7-3.1-7.7-7.2 0-4.6 4.1-6.7 4.6-11.3 3 1.6 4.1 4.1 4.1 6.2 1-1 1.6-2.6 1.6-4.1 3.1 2.6 5.1 5.6 5.1 9.2 0 4.1-3.2 7.2-7.7 7.2z" />
      <path d="M16 24.3c-1.7 0-3-1.2-3-2.8 0-1.9 1.6-2.7 3-4.3 1.4 1.6 3 2.4 3 4.3 0 1.6-1.3 2.8-3 2.8z" stroke="var(--icon-accent, #c2255c)" />
    </>
  ),
  /** Do something else. */
  leaf: (
    <>
      <Blob rotate={35} />
      <path fill="var(--icon-fill, #fff)" d="M6.5 25.5C6.5 14 13 6.5 25.5 6.5c0 12.5-7.5 19-19 19z" />
      <path d="M6.5 25.5L19 13" />
      <Accent>
        <path d="M13 19.5l-.4-3.4M16.2 16.3l-.3-3" />
      </Accent>
    </>
  ),
  /** Late nights, when urges peak. */
  moon: (
    <>
      <Blob rotate={-25} />
      <path fill="var(--icon-fill, #fff)" d="M24 20.5A10 10 0 0 1 11.5 8a10 10 0 1 0 12.5 12.5z" />
      <Accent>
        <path d="M22 5v3.6M20.2 6.8h3.6M27 11.5v2.4M25.8 12.7h2.4" />
      </Accent>
    </>
  ),
  /** Noticing patterns: Bloom's lattice of light. */
  lattice: (
    <>
      <Blob rotate={5} />
      {[
        [10, 10], [16, 10], [22, 10],
        [7, 16], [13, 16], [19, 16], [25, 16],
        [10, 22], [16, 22], [22, 22],
      ].map(([cx, cy]) => (
        <Dot key={`${cx}-${cy}`} cx={cx} cy={cy} r={1.3} />
      ))}
      <circle cx="19" cy="16" r="3.6" stroke="var(--icon-accent, #c2255c)" />
    </>
  ),
  /** Kept only with a yes: privacy. */
  shieldHeart: (
    <>
      <Blob rotate={-5} />
      <path fill="var(--icon-fill, #fff)" d="M16 4.5l9 3.4v7.2c0 6.1-4 10.4-9 12.4-5-2-9-6.3-9-12.4V7.9z" />
      <path
        d="M16 20.5s-4-2.4-4-5.1a2.2 2.2 0 0 1 4-1.1 2.2 2.2 0 0 1 4 1.1c0 2.7-4 5.1-4 5.1z"
        stroke="var(--icon-accent, #c2255c)"
      />
    </>
  ),
  /** Say it out loud. */
  mic: (
    <>
      <Blob rotate={15} />
      <rect x="12.5" y="4.5" width="7" height="13.5" rx="3.5" fill="var(--icon-fill, #fff)" />
      <path d="M8.8 15a7.2 7.2 0 0 0 14.4 0M16 22.5v5M12.5 27.5h7" />
      <Accent>
        <path d="M5 10.5c-.7 1.4-.7 3.6 0 5M27 10.5c.7 1.4.7 3.6 0 5" />
      </Accent>
    </>
  ),
  /** The round-screen charm. */
  charm: (
    <>
      <Blob rotate={-18} />
      <circle cx="16" cy="18" r="10" fill="var(--icon-fill, #fff)" />
      <circle cx="16" cy="18" r="7" strokeDasharray="1.5 2.6" />
      <path d="M16 8V5.5" />
      <circle cx="16" cy="3.9" r="1.6" fill="var(--icon-fill, #fff)" />
      <Dot cx={13.6} cy={17.2} r={1.1} />
      <Dot cx={18.4} cy={17.2} r={1.1} />
      <path d="M14.2 20.3c1 .9 2.6.9 3.6 0" stroke="var(--icon-accent, #c2255c)" />
    </>
  ),
  /** One tap to begin. */
  tap: (
    <>
      <Blob rotate={30} dy={2} />
      <path fill="var(--icon-fill, #fff)" d="M13 18.5V10a2 2 0 0 1 4 0v6M17 14.5a2 2 0 0 1 4 0v2M21 15.5a2 2 0 0 1 4 0V21c0 3.9-3.1 6.5-7 6.5h-1.6c-2.2 0-3.8-.9-5.1-2.7L8 21a2 2 0 0 1 3.1-2.5L13 20.5" />
      <Accent>
        <path d="M9.6 7.4a6.2 6.2 0 0 1 10.8 0M6.8 5.5a9.6 9.6 0 0 1 16.4 0" />
      </Accent>
    </>
  ),
  /** Affective personas. */
  people: (
    <>
      <Blob rotate={-10} />
      <circle cx="12" cy="11.5" r="3.8" fill="var(--icon-fill, #fff)" />
      <path d="M5 26c0-4.1 3.1-7.3 7-7.3s7 3.2 7 7.3" />
      <circle cx="22" cy="12.8" r="3" fill="var(--icon-fill, #fff)" />
      <path d="M20.5 19c3.6-.5 7 2.4 7 6.6" />
      <Accent>
        <path d="M5.5 6.5l1.4 1.2M3.8 10.4h1.8" />
      </Accent>
    </>
  ),
  /** An insight. */
  bulb: (
    <>
      <Blob rotate={20} />
      <path fill="var(--icon-fill, #fff)" d="M12.2 21.5c0-2.3-3.2-4.1-3.2-8.7a7 7 0 0 1 14 0c0 4.6-3.2 6.4-3.2 8.7z" />
      <path d="M12.7 25h6.6M14 28.2h4" />
      <Accent>
        <path d="M16 2.8v1.8M5.2 7l1.5 1M26.8 7l-1.5 1M3.6 13.2h1.8M28.4 13.2h-1.8" />
      </Accent>
    </>
  ),
  /** A check-in later. */
  checkIn: (
    <>
      <Blob rotate={-30} />
      <path d="M26 16a10 10 0 1 1-3-7.1" />
      <path d="M26.2 5.5v4.5h-4.5" />
      <path d="M16 10.5V16l3.6 2.2" />
      <Accent>
        <path d="M20.5 25l2.1 2.1 4.4-4.6" />
      </Accent>
    </>
  ),
  /** Bloom itself: a small flower. */
  bloom: (
    <>
      <Blob rotate={0} />
      {[0, 72, 144, 216, 288].map((r) => (
        <ellipse key={r} fill="var(--icon-fill, #fff)" cx="16" cy="9.6" rx="3.4" ry="5" transform={`rotate(${r} 16 15)`} />
      ))}
      <circle cx="16" cy="15" r="2.4" fill="var(--icon-accent, #c2255c)" stroke="none" />
      <path d="M16 22.5c0 2.3.3 4 .9 5.5M16.5 25.8c1.5-1.4 3.2-1.9 4.8-1.6" />
    </>
  ),
  /** Having second thoughts: a thought bubble, drawn like the sketch reference. */
  thought: (
    <>
      <Blob rotate={-20} dy={0} />
      <path
        fill="var(--icon-fill, #fff)"
        d="M10.4 20.5c-2.9.1-4.7-2.5-3.6-5-1.7-2.3.2-5.7 3.1-5.4.5-2.9 4-4.2 6.4-2.5 1.9-2 5.4-1.5 6.4 1 2.8.1 4.5 3.1 3.2 5.5 1.4 2.5-.5 5.4-3.3 5.1-1.3 2.3-4.7 2.6-6.4.6-1.7 1.3-4.4.9-5.8-.3z"
      />
      <circle cx="8.6" cy="24.6" r="2.1" fill="var(--icon-fill, #fff)" />
      <circle cx="5" cy="28.2" r="1.2" fill="var(--icon-fill, #fff)" />
      <Accent>
        <path d="M27.6 6.2l1.4-1.4M28.6 10.4h1.9" />
      </Accent>
    </>
  ),
  /** Thoughts drifting by. */
  drift: (
    <>
      <Blob rotate={12} />
      <path d="M4 20c3-4.5 5.5-4.5 8 0s5 4.5 8 0 5-4.5 8 0" strokeDasharray="0.1 3.6" strokeWidth="2.4" />
      <path fill="var(--icon-fill, #fff)" d="M7 10.5c1.3-2.4 4.4-3 6.3-1.2 1-2.4 4.2-3 5.9-1 1.9-.5 3.8.9 3.8 3H7z" />
      <Accent>
        <path d="M25.5 6l1.6-1.2M27 10h2" />
      </Accent>
    </>
  ),
  /** A small sparkle, for moments of delight. */
  sparkle: (
    <>
      <Blob rotate={-40} />
      <path fill="var(--icon-fill, #fff)" d="M15 5.5c.6 5.2 2.6 7.6 7.5 8.5-4.9.9-6.9 3.3-7.5 8.5-.6-5.2-2.6-7.6-7.5-8.5 4.9-.9 6.9-3.3 7.5-8.5z" />
      <Accent>
        <path d="M24.5 20.5v5M22 23h5" />
      </Accent>
    </>
  ),
  /** Screen design rules: a grid. */
  grid: (
    <>
      <Blob rotate={22} />
      <circle cx="16" cy="16" r="11" fill="var(--icon-fill, #fff)" />
      <path d="M16 5v22M5 16h22" strokeDasharray="1.4 2.4" />
      <circle cx="16" cy="16" r="5.8" stroke="var(--icon-accent, #c2255c)" />
    </>
  ),
  /** Play the film. */
  film: (
    <>
      <Blob rotate={-12} />
      <rect x="4.5" y="7.5" width="23" height="17" rx="3.5" fill="var(--icon-fill, #fff)" />
      <path d="M14 12.3v7.4l6-3.7z" stroke="var(--icon-accent, #c2255c)" />
      <path d="M8 27.5h16" />
    </>
  ),
} satisfies Record<string, ReactNode>;

export type BloomIconName = keyof typeof icons;
export const bloomIconNames = Object.keys(icons) as BloomIconName[];

type Props = {
  name: BloomIconName;
  size?: number;
  /** Accessible name. Leave empty when the icon sits next to text that says the same thing. */
  title?: string;
  className?: string;
  /** Override the blob and spark colours, e.g. on dark surfaces. */
  tint?: string;
  accent?: string;
  /** Fill inside the outlines (white by default; use a dark fill on dark surfaces). */
  fill?: string;
};

export default function BloomIcon({ name, size = 32, title, className = "", tint, accent, fill }: Props) {
  const style = { ...(tint ? { "--icon-tint": tint } : {}), ...(accent ? { "--icon-accent": accent } : {}), ...(fill ? { "--icon-fill": fill } : {}) } as CSSProperties;
  return (
    <svg
      viewBox="0 0 32 32"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth={2.25}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`shrink-0 ${className}`}
      style={style}
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      focusable="false"
    >
      {title && <title>{title}</title>}
      {icons[name]}
    </svg>
  );
}
