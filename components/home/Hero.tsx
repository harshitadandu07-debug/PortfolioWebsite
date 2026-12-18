import Image from "next/image";
import type { CSSProperties } from "react";
import { hero } from "@/content/home";
import Camera from "./Camera";
import PaintBrushes from "./PaintBrushes";
import HeroTestimonials from "./HeroTestimonials";

const pressMe =
  "pointer-events-none absolute whitespace-nowrap font-body text-[color:var(--gray)] opacity-0 transition-opacity duration-300 max-md:hidden";

const infoRow = "flex items-center gap-[4px] font-body text-[color:var(--gray)] md:gap-[calc(4_*_var(--u))]";

// From md up the hero is the Figma frame (1536 wide): every number below is a pixel from that frame, and `--u` is one
// frame pixel. The frame stops growing at 1440px so it doesn't balloon on big monitors, and shrinks with the viewport
// below that. On phones the same pieces stack in a single column and the desk objects sit under the text.
const u = (px: number) => `calc(${px} * var(--u))`;

// The desk (brushes, camera, mixtape) is its own box so it can be dropped into the flow on mobile.
const DESK = { x: 880, y: 500, w: 360, h: 330 };
const at = (left: number, top: number, extra: CSSProperties = {}): CSSProperties => ({ left: u(left - DESK.x), top: u(top - DESK.y), ...extra });

export default function Hero() {
  return (
    <section className="relative mx-auto w-full max-w-[1440px] px-4 pb-16 pt-[112px] [--u:calc(min(100vw,1440px)/1536)] md:h-[calc(875_*_var(--u))] md:p-0">
      <div className="md:absolute md:left-[calc(236.8_*_var(--u))] md:top-[calc(208_*_var(--u))] md:w-[calc(960_*_var(--u))]">
        <h1 className="whitespace-nowrap font-display text-[min(calc((100vw_-_32px)_/_6.5),64px)] font-medium leading-none tracking-[-0.02em] text-brand md:pt-[calc(20_*_var(--u))] md:text-[calc(102.4_*_var(--u))] md:leading-[calc(85.33_*_var(--u))]">
          {hero.title}
        </h1>
        <p className="mt-3 max-w-[560px] font-display text-[clamp(24px,6.6vw,30px)] font-normal leading-[1.2] tracking-[-0.03em] md:mt-[calc(40_*_var(--u))] md:w-[calc(713.6_*_var(--u))] md:max-w-none md:text-[calc(42.67_*_var(--u))] md:leading-[calc(51.2_*_var(--u))]">
          {hero.tagline}
        </p>
        <p className="mt-6 font-body text-[18px] leading-[1.4] tracking-[-0.01em] md:mt-[calc(26_*_var(--u))] md:text-[calc(21.33_*_var(--u))] md:leading-[1.4]">
          <a href={hero.linkedin} className="text-[color:var(--gray)] underline">{hero.talkLink} </a>
          {hero.talkRest.trimStart()}
        </p>
      </div>

      <div className="mt-9 md:absolute md:left-[calc(236.8_*_var(--u))] md:top-[calc(568_*_var(--u))] md:mt-0">
        <HeroTestimonials>
          <div className="flex flex-col gap-[8px] text-[16px] leading-[22px] tracking-[-0.01em] md:gap-[calc(8_*_var(--u))] md:text-[calc(17.07_*_var(--u))] md:leading-[calc(23.47_*_var(--u))]">
            <div className={infoRow}>
              <Image src="/icons/icon-laptop.svg" alt="" width={16} height={13} className="h-auto w-[16px] md:w-[calc(16_*_var(--u))]" />
              <span>{hero.experience}</span>
            </div>
            <div className={infoRow}>
              <Image src="/icons/icon-pencil.svg" alt="" width={24} height={24} className="h-[16px] w-[16px] md:h-[calc(16_*_var(--u))] md:w-[calc(16_*_var(--u))]" />
              <span>{hero.prev}</span>
            </div>
            <div className={infoRow}>
              <Image src="/icons/icon-grad.svg" alt="" width={24} height={24} className="h-[16px] w-[16px] md:h-[calc(16_*_var(--u))] md:w-[calc(16_*_var(--u))]" />
              <span>{hero.school}</span>
            </div>
          </div>
        </HeroTestimonials>
      </div>

      {/* Desk objects: brushes, camera, mixtape */}
      <div
        className="relative mx-auto mt-10 max-md:!h-[var(--desk-h)] [--u:calc(min(100vw_-_40px,360px)/360)] md:absolute md:left-[calc(920_*_var(--u))] md:top-[calc(500_*_var(--u))] md:mx-0 md:mt-0 md:[--u:calc(min(100vw,1440px)/1536)]"
        style={{ width: u(DESK.w), height: u(DESK.h), ["--desk-h" as string]: u(DESK.h + 230) }}
      >
        {/* Hover: each object tilts a little; the pressable ones say so. */}
        <PaintBrushes
          className="peer/brush absolute rotate-[14deg] hover:rotate-[6deg] focus-visible:rotate-[6deg]"
          style={at(910, 557, { width: u(99), height: u(160) })}
        />
        <span className={`${pressMe} peer-hover/brush:opacity-100 peer-focus-visible/brush:opacity-100`} style={at(905, 735, { fontSize: u(14) })}>
          Press me!
        </span>
        <Camera
          className="peer/camera absolute z-10 transition-transform duration-300 ease-out hover:-rotate-[5deg] focus-visible:-rotate-[5deg]"
          style={at(1040, 513, { fontSize: u(194 / 165) })}
        />
        <span className={`${pressMe} z-20 peer-hover/camera:opacity-100 peer-focus-visible/camera:opacity-100`} style={at(1112, 486, { fontSize: u(14) })}>
          Press me!
        </span>
        <Image
          src="/images/home/hero/mixtape.png"
          alt=""
          width={432}
          height={324}
          className="absolute rotate-[6.5deg] drop-shadow-[0_4px_4px_rgba(0,0,0,0.25)] transition-transform duration-300 ease-out hover:rotate-[0.5deg]"
          style={at(1027, 662, { width: u(201) })}
          draggable={false}
        />
      </div>
    </section>
  );
}
