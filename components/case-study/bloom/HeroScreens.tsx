import Image from "next/image";
import type { CSSProperties } from "react";
import Fit from "@/components/ui/Fit";

// Bloom hero: the honeycomb of round Bloom screens from the "Hero · Coping flows" Figma frame (Portfolio Final
// Revamp, node 338:2798), shown smaller on top of the pink hero gradient, with three cursor labels naming what
// Bloom does. Screens are placed on Figma's 2800 × 1600 canvas and scaled to fit.

const H = "/images/case-studies/bloom/hero";
const TILE = 300;

// Real screens: file, Figma position, and a short description for the screen-reader summary.
const tiles: { file: string; x: number; y: number }[] = [
  { file: "small-idea", x: 764, y: 326 },
  { file: "what-happened", x: 1088, y: 326 },
  { file: "passing-clouds", x: 1412, y: 326 },
  { file: "how-did-it-feel", x: 1736, y: 326 },
  { file: "lattice", x: 602, y: 650 },
  { file: "do-something-else", x: 926, y: 650 },
  { file: "hi-im-bloom", x: 1250, y: 650 },
  { file: "what-would-you-like", x: 1574, y: 650 },
  { file: "tea-helped", x: 1898, y: 650 },
  { file: "was-that-helpful", x: 764, y: 974 },
  { file: "count-back", x: 1088, y: 974 },
  { file: "moments", x: 1412, y: 974 },
  { file: "how-it-felt", x: 1736, y: 974 },
];

// Faint dashed circles around the real screens; blur grows toward the edges.
// One ring of faint, dotted circles hugging the screens. Blur is worked out from distance (see below).
const placeholders: [number, number, number][] = [
  [602, 2, 3], [926, 2, 2.5], [1250, 2, 2], [1574, 2, 2.5], [1898, 2, 3],
  [440, 326, 1.5], [2060, 326, 1.5],
  [278, 650, 2], [2222, 650, 2],
  [440, 974, 1.5], [2060, 974, 1.5],
  [602, 1298, 3], [926, 1298, 2.5], [1250, 1298, 2], [1574, 1298, 2.5], [1898, 1298, 3],
];

// Each label hangs off its cursor (cursor tip at x, y on the Figma canvas). The left label sits to the left of a
// mirrored cursor, so its bubble ends where the arrow begins; the other two start where theirs end.
const labels = [
  { text: "Rediscover yourself beyond the relationship", x: 643, y: 877, delay: 0.3, path: "a", side: "left" as const, from: [-70, 40] },
  { text: "Create space for intentional choices.", x: 2027, y: 557, delay: 0.6, path: "b", side: "right" as const, from: [70, -40] },
  { text: "Build emotional awareness.", x: 1597, y: 1267, delay: 0.9, path: null, side: "right" as const, from: [40, 60] },
];

// The ring of screens plus its circles, cut off part-way through the bottom row so the cluster sits on the hero's
// bottom edge with only a little of the faint circles showing.
const WIN = { x: 200, y: 0, w: 2400, h: 1440 };
const pct = (v: number, start: number, size: number) => `${((v - start) / size) * 100}%`;

export default function HeroScreens() {
  return (
    <section
      aria-labelledby="cs-hero-summary"
      className="w-full overflow-hidden bg-[linear-gradient(180deg,#f8f5f0_0%,#e2ace6_45%,#2f0710_100%)] px-5 pb-0 pt-24 md:pt-28"
    >
      <p id="cs-hero-summary" className="sr-only">
        Thirteen of Bloom&apos;s round screens, including “Hi, I’m Bloom”, “What would you like to do?”, a breathing pause and an
        awareness view, with three notes: {labels.map((l) => l.text).join(" ")}
      </p>
      <div className="relative mx-auto w-full max-w-[860px] lg:max-w-[1000px]">
        <Fit w={WIN.w} h={WIN.h} minScale={0.3} className="[mask-image:linear-gradient(to_right,transparent,#000_10%,#000_90%,transparent)]">
          <div className="relative h-[1600px] w-[2800px]" style={{ transform: `translate(${-WIN.x}px, ${-WIN.y}px)` }} aria-hidden>
            {placeholders.map(([x, y]) => {
              // Progressive blur: the further a circle sits from the centre of the cluster, the blurrier and fainter it is.
              const d = Math.hypot(x + TILE / 2 - 1400, (y + TILE / 2 - 800) * 1.4) / 1100; // ~0.4 nearest → ~1 furthest
              return (
                <div
                  key={`${x}-${y}`}
                  className="absolute rounded-full border-[6px] border-dotted border-white/90 bg-white/10"
                  style={{ left: x, top: y, width: TILE, height: TILE, filter: `blur(${(d * 7).toFixed(1)}px)`, opacity: +(1.2 - d * 0.5).toFixed(2) }}
                />
              );
            })}
            {tiles.map((t) => (
              // The exports carry a white backdrop and shadow, so each sits in a round, shadowed tile window.
              <div
                key={t.file}
                className="absolute overflow-hidden rounded-full border-4 border-white shadow-[0_8px_12px_rgba(0,0,0,0.18)]"
                style={{ left: t.x, top: t.y, width: TILE, height: TILE }}
              >
                <Image
                  src={`${H}/${t.file}.png`}
                  alt=""
                  width={356}
                  height={356}
                  sizes="(min-width: 1000px) 130px, 14vw"
                  priority={t.file === "hi-im-bloom"}
                  className="absolute max-w-none"
                  style={{ left: -32, top: -24, width: 356, height: 356 }}
                />
              </div>
            ))}
          </div>
        </Fit>
        {/* Labels stay at a readable size instead of scaling with the screens. */}
        <div aria-hidden className="pointer-events-none absolute inset-0 hidden lg:block">
          {labels.map((l) => (
            <div
              key={l.text}
              className="absolute motion-reduce:!animate-none"
              style={
                {
                  left: pct(l.x, WIN.x, WIN.w),
                  top: pct(l.y, WIN.y, WIN.h),
                  "--from-x": `${l.from[0]}px`,
                  "--from-y": `${l.from[1]}px`,
                  // Glide in first, then (for the two that move) start wandering once the label has opened.
                  animation: [
                    `bloom-cursor-in 0.9s cubic-bezier(0.22, 1, 0.36, 1) ${l.delay}s both`,
                    l.path && `bloom-cursor-${l.path} 9s cubic-bezier(0.45, 0, 0.25, 1) ${l.delay + 2}s infinite`,
                  ]
                    .filter(Boolean)
                    .join(", "),
                } as CSSProperties
              }
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={`${H}/cursor-right.svg`}
                alt=""
                width={16}
                height={16}
                className={`absolute top-0 size-4 max-w-none ${l.side === "left" ? "-left-4 -scale-x-100" : "left-0"}`}
              />
              <p
                style={{ animation: `bloom-label-in 0.35s cubic-bezier(0.34, 1.56, 0.64, 1) ${l.delay + 0.75}s both`, transformOrigin: l.side === "left" ? "top right" : "top left" }}
                className={`absolute top-[17px] whitespace-nowrap motion-reduce:!animate-none ${l.side === "left" ? "right-[12px]" : "left-[12px]"} rounded-full bg-[#3b3b3b] px-3.5 py-1.5 font-body text-[14px] font-semibold text-white shadow-[0_6px_16px_rgba(0,0,0,0.18)]`}
              >
                {l.text}
              </p>
            </div>
          ))}
        </div>
      </div>
      {/* Below 1024 px the labels would collide with the screens, so they sit underneath instead. */}
      <ul aria-hidden className="mx-auto my-6 flex max-w-[360px] flex-col items-center gap-2 lg:hidden">
        {labels.map((l) => (
          <li key={l.text} className="rounded-full bg-[#3b3b3b] px-4 py-2 text-center font-body text-[13px] font-semibold text-white">
            {l.text}
          </li>
        ))}
      </ul>
    </section>
  );
}
