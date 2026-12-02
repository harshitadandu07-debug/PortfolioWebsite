import Image from "next/image";
import Fit from "@/components/ui/Fit";

// Bloom hero, from the "Hero · Coping flows" Figma frame (Portfolio Final Revamp, node 338:2798): a honeycomb of
// round Bloom screens fading into faint placeholder circles, with three cursor labels naming what Bloom does.
// Laid out on Figma's 2800 × 1600 canvas and scaled to fit; on phones it crops the sides and the three labels are
// repeated as text below.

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

export default function HeroScreens() {
  return (
    <section aria-labelledby="cs-hero-summary" className="w-full overflow-hidden bg-white pt-14">
      <p id="cs-hero-summary" className="sr-only">
        Thirteen of Bloom&apos;s round screens, including “Hi, I’m Bloom”, “What would you like to do?”, a breathing pause and an
        awareness view, with three notes: {labels.map((l) => l.text).join(" ")}
      </p>
      <Fit w={2800} h={1600} minScale={0.34}>
        <div className="relative h-[1600px] w-[2800px]" aria-hidden>
          {placeholders.map(([x, y, blur]) => (
            <div
              key={`${x}-${y}`}
              className="absolute rounded-full border-2 border-dashed border-[#ccc] bg-[#f9f9f9]"
              style={{ left: x, top: y, width: TILE, height: TILE, filter: `blur(${blur}px)` }}
            />
          ))}
          {/* Edge fade into the page. */}
          <div
            className="absolute inset-0"
            style={{ background: "radial-gradient(ellipse 50% 50% at 50% 50%, rgba(255,255,255,0) 55%, rgba(255,255,255,0.6) 75%, rgba(255,255,255,0.95) 90%, #fff 100%)" }}
          />
          {tiles.map((t) => (
            // Exports include the drop shadow, so they sit 28 px left and 20 px above the tile box.
            <Image
              key={t.file}
              src={`${H}/${t.file}.png`}
              alt=""
              width={356}
              height={356}
              sizes="13vw"
              priority={t.file === "hi-im-bloom"}
              className="absolute max-w-none"
              style={{ left: t.x - 28, top: t.y - 20, width: 356, height: 356 }}
            />
          ))}
          {labels.map((l) => (
            <div key={l.text} className="max-md:hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`${H}/${l.cursor.file}`} alt="" width={26} height={26} className="absolute" style={{ left: l.cursor.x, top: l.cursor.y }} />
              <p
                className="absolute whitespace-nowrap rounded-full bg-[#3b3b3b] px-[26px] py-[14px] font-body text-[26px] font-semibold text-white"
                style={{ left: l.x, top: l.y }}
              >
                {l.text}
              </p>
            </div>
          ))}
        </div>
      </Fit>
      {/* On phones the labels at the edges get cropped, so repeat them here. */}
      <ul aria-hidden className="mx-auto mt-2 flex max-w-[360px] flex-col items-center gap-2 px-5 md:hidden">
        {labels.map((l) => (
          <li key={l.text} className="rounded-full bg-[#3b3b3b] px-4 py-2 text-center font-body text-[13px] font-semibold text-white">
            {l.text}
          </li>
        ))}
      </ul>
    </section>
  );
}
