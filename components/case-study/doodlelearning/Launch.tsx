import Image from "next/image";
import { Nunito } from "next/font/google";
import Fit from "@/components/ui/Fit";
import { phone, space, type } from "./tokens";

// After Experiment 4: the launch, from Harshita's Figma frame "Experiment 5" (node 796:572). The signup screens are
// shown on a phone and a desktop over the blue backdrop. Per her comment, both screens' subtitle reads "Start your
// 7-day trial in 3 steps" instead of "Cancel anytime, no questions asked.": that line is covered with white and set
// again in DoodleLearning's typeface, at the screenshot's own pixel size.

const IMG = "/images/case-studies/doodlelearning/launch";
const nunito = Nunito({ subsets: ["latin"], weight: ["400"], display: "swap" });
const SUBTITLE = "Start your 7-day trial in 3 steps";

type Shot = {
  src: string;
  w: number;
  h: number;
  // The old subtitle: the band to cover, the line's centre and its type size, all in screenshot px.
  band: { x: number; y: number; w: number; h: number };
  centerY: number;
  size: number;
};

const MOBILE: Shot = { src: `${IMG}/signup-mobile.png`, w: 640, h: 2325, band: { x: 100, y: 196, w: 440, h: 46 }, centerY: 218, size: 21 };
const DESKTOP: Shot = { src: `${IMG}/signup-desktop.png`, w: 2688, h: 1854, band: { x: 1100, y: 244, w: 490, h: 52 }, centerY: 269, size: 25 };

// A screenshot at its own pixel size with the subtitle replaced, scaled down to `width`.
function Screen({ s, width, alt }: { s: Shot; width: number; alt: string }) {
  const k = width / s.w;
  return (
    <div className="relative overflow-hidden" style={{ width, height: s.h * k }} role="img" aria-label={alt}>
      <div className="absolute left-0 top-0 origin-top-left" style={{ width: s.w, height: s.h, transform: `scale(${k})` }}>
        <Image src={s.src} alt="" width={s.w} height={s.h} sizes={`${Math.round(width * 2)}px`} className="block h-full w-full max-w-none" draggable={false} />
        <div className="absolute bg-white" style={{ left: s.band.x, top: s.band.y, width: s.band.w, height: s.band.h }} />
        <p
          className={`${nunito.className} absolute inset-x-0 -translate-y-1/2 text-center leading-none text-[#5b606b]`}
          style={{ top: s.centerY, fontSize: s.size }}
        >
          {SUBTITLE}
        </p>
      </div>
    </div>
  );
}

// The Figma canvas: 1008 x 525, phone left of centre, desktop to its right.
const C = { w: 1008, h: 525 };

function Devices() {
  return (
    <div className="relative overflow-hidden rounded-[8px]">
      <Fit w={C.w} h={C.h}>
        <div className="relative" style={{ width: C.w, height: C.h }}>
          <Image src={`${IMG}/backdrop.jpg`} alt="" fill sizes="1008px" className="object-cover" />
          {/* Phone: the same soft grey rim as the phones in the experiments. */}
          <div className={`absolute overflow-hidden border-[5px] border-[#dadada] bg-white p-[2px] ${phone.outer}`} style={{ left: 267, top: 79, width: 168, height: 365 }}>
            <div className={`h-full overflow-hidden ${phone.inner}`}>
              <Screen s={MOBILE} width={154} alt="The new signup on a phone: create an account first, with Google, Facebook or Apple" />
            </div>
          </div>
          {/* Desktop: a thin grey bezel. */}
          <div className="absolute overflow-hidden rounded-[14px] border-[6px] border-[#dadada] bg-white" style={{ left: 461, top: 149, width: 345, height: 238 }}>
            <div className="h-full overflow-hidden rounded-[8px]">
              <Screen s={DESKTOP} width={333} alt="The new signup on desktop: the account step beside its progress card" />
            </div>
          </div>
        </div>
      </Fit>
    </div>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div className="flex items-center gap-4">
      <p className={`${type.metric} w-[120px] shrink-0 md:w-[168px]`}>{value}</p>
      <p className={type.subheading}>{label}</p>
    </div>
  );
}

export default function Launch({ className = "" }: { className?: string }) {
  return (
    <div className={className}>
      <figure className={space.media}>
        <Devices />
        <figcaption className={`${type.caption} ${space.caption} text-center`}>The new account-first signup flow.</figcaption>
      </figure>

      <div className={space.block}>
        <h3 className={type.heading}>So, did we help more families get started?</h3>
        <div className={`${space.media} grid gap-4 md:grid-cols-2`}>
          <div className="grid gap-4">
            <div className="surface-gray px-6 py-6 md:px-8 md:py-7">
              <p className={type.eyebrow}>Measured impact</p>
              <div className="mt-4">
                <Stat value="25.6%" label="Increase in account creation" />
              </div>
            </div>
            <div className="surface-gray px-6 py-6 md:px-8 md:py-7">
              <Stat value="6.5%" label="Increase in trial activation" />
            </div>
          </div>
          <div className="surface-gray relative overflow-hidden px-6 pb-40 pt-6 md:px-8 md:pb-7 md:pt-7">
            <p className={type.eyebrow}>What&apos;s next</p>
            <p className={`${type.metric} mt-4`}>Q1 2027</p>
            <p className={`${type.subheading} mt-3`}>Trial transparency A/B test</p>
            <Image
              src={`${IMG}/family.png`}
              alt="Illustration of a parent and child looking at a tablet together"
              width={1169}
              height={833}
              sizes="240px"
              className="absolute bottom-0 right-2 h-auto w-[200px] md:w-[46%]"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
