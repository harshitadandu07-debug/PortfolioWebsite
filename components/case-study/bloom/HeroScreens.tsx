import Image from "next/image";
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
const placeholders: [number, number, number][] = [
  [278, 2, 5.5], [602, 2, 4], [926, 2, 3], [1250, 2, 2.5], [1574, 2, 3], [1898, 2, 4], [2222, 2, 5.5],
  [116, 326, 3.5], [440, 326, 1.5], [2060, 326, 1.5], [2384, 326, 3.5],
  [-46, 650, 4], [278, 650, 1.5], [2222, 650, 1.5], [2546, 650, 4],
  [116, 974, 3.5], [440, 974, 1.5], [2060, 974, 1.5], [2384, 974, 3.5],
  [278, 1298, 5.5], [602, 1298, 4], [926, 1298, 3], [1250, 1298, 2.5], [1574, 1298, 3], [1898, 1298, 4], [2222, 1298, 5.5],
];

const labels = [
  { text: "Rediscover yourself beyond the relationship", x: 60, y: 903, cursor: { file: "cursor-left.svg", x: 617, y: 877 } },
  { text: "Create space for intentional choices.", x: 2041, y: 583, cursor: { file: "cursor-right.svg", x: 2027, y: 557 } },
  { text: "Build emotional awareness.", x: 1609, y: 1295, cursor: { file: "cursor-right.svg", x: 1597, y: 1267 } },
];

// The whole Figma canvas, so the faint circles spread around the screens as in the design.
const WIN = { x: 0, y: 0, w: 2800, h: 1600 };
const pct = (v: number, start: number, size: number) => `${((v - start) / size) * 100}%`;

export default function HeroScreens() {
  return (
    <section
      aria-labelledby="cs-hero-summary"
      className="w-full overflow-hidden bg-[linear-gradient(180deg,#f8f5f0_0%,#e2ace6_45%,#2f0710_100%)] px-5 pb-12 pt-20 md:pb-16 md:pt-24"
    >
      <p id="cs-hero-summary" className="sr-only">
        Thirteen of Bloom&apos;s round screens, including “Hi, I’m Bloom”, “What would you like to do?”, a breathing pause and an
        awareness view, with three notes: {labels.map((l) => l.text).join(" ")}
      </p>
      <div className="relative mx-auto w-full max-w-[880px] lg:max-w-[960px]">
        <Fit w={WIN.w} h={WIN.h} minScale={0.3} className="[mask-image:radial-gradient(ellipse_closest-side_at_center,#000_70%,transparent_100%)]">
          <div className="relative h-[1600px] w-[2800px]" style={{ transform: `translate(${-WIN.x}px, ${-WIN.y}px)` }} aria-hidden>
            {placeholders.map(([x, y, blur]) => (
              <div
                key={`${x}-${y}`}
                className="absolute rounded-full border-2 border-dashed border-white/60 bg-white/15"
                style={{ left: x, top: y, width: TILE, height: TILE, filter: `blur(${blur}px)` }}
              />
            ))}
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
                  sizes="(min-width: 960px) 110px, 12vw"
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
            <div key={l.text}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={`${H}/${l.cursor.file}`}
                alt=""
                width={13}
                height={13}
                className="absolute"
                style={{ left: pct(l.cursor.x, WIN.x, WIN.w), top: pct(l.cursor.y, WIN.y, WIN.h) }}
              />
              <p
                className="absolute whitespace-nowrap rounded-full bg-[#3b3b3b] px-3 py-1.5 font-body text-[13px] font-semibold text-white shadow-[0_6px_16px_rgba(0,0,0,0.18)]"
                style={{ left: pct(l.x, WIN.x, WIN.w), top: pct(l.y, WIN.y, WIN.h) }}
              >
                {l.text}
              </p>
            </div>
          ))}
        </div>
      </div>
      {/* Below 1024 px the labels would collide with the screens, so they sit underneath instead. */}
      <ul aria-hidden className="mx-auto mt-6 flex max-w-[360px] flex-col items-center gap-2 lg:hidden">
        {labels.map((l) => (
          <li key={l.text} className="rounded-full bg-[#3b3b3b] px-4 py-2 text-center font-body text-[13px] font-semibold text-white">
            {l.text}
          </li>
        ))}
      </ul>
    </section>
  );
}
