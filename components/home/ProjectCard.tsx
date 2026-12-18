import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/content/home";
import Fit from "@/components/ui/Fit";
import ComingSoon from "./ComingSoon";
import Reveal from "./Reveal";

// Harshita's ink arrow (Figma "Icon / Arrow Up Right", 24px in a 30px box). On hover it turns 45deg to point right.
function Arrow() {
  return (
    <svg
      className="absolute left-[392px] top-[44px] size-[30px] p-[3px] transition-transform duration-300 ease-out group-hover:rotate-45 group-focus-visible:rotate-45 motion-reduce:transition-none"
      viewBox="0 0 24 24"
      fill="#FEFCF2"
      aria-hidden="true"
    >
      <path fillRule="evenodd" clipRule="evenodd" d="M4 20C7.66667 15 12.6667 9.66667 19 4L20 5.4C14.6667 11.4667 9.33333 16.3333 4 20Z" />
      <path fillRule="evenodd" clipRule="evenodd" d="M8 4.60003C12 3.93336 16.0667 3.73336 20.2 4.00003C20.7333 4.00003 21 4.33336 21 5.00003C20.8 9.46669 20.4 13.1334 19.8 16C19.0667 12 18.8667 8.60003 19.2 5.80003C15.0667 5.93336 11.3333 5.53336 8 4.60003Z" />
    </svg>
  );
}

// Each card uses the artwork from its case study's hero. At rest a card shows its cover with the product UI resting
// low; on hover the pieces spring up into the full composition one after another (lead screen first, then the ones
// beside it), and drop back together when the pointer leaves. Touch screens and reduced-motion users get the full
// composition with no resting offset, since they can't hover.
const piece =
  "absolute transition-[translate] duration-[380ms] ease-[cubic-bezier(0.4,0,0.2,1)] motion-reduce:transition-none " +
  "[@media(hover:hover)_and_(prefers-reduced-motion:no-preference)]:translate-y-[var(--rest)] " +
  "group-hover:!translate-y-0 group-hover:delay-[var(--d)] group-hover:duration-[650ms] group-hover:ease-[cubic-bezier(0.34,1.45,0.64,1)] " +
  "group-focus-visible:!translate-y-0";

type P = { src: string; w: number; h: number; left?: number; width?: number; top?: number; height?: number; rest: number; d: number; z?: number; className?: string };

// A strip of an artwork, positioned in percent of its parent box so the strips join back into the original image.
function Piece({ src, w, h, left = 0, width = 100, top = 0, height = 100, rest, d, z = 0, className = "" }: P) {
  return (
    <div
      className={piece}
      style={{ left: `${left}%`, width: `${width}%`, top: `${top}%`, height: `${height}%`, zIndex: z, ["--rest" as string]: `${rest}px`, ["--d" as string]: `${d}ms` }}
    >
      <Image src={src} alt="" width={w} height={h} sizes="320px" className={`h-full w-full max-w-none ${className}`} />
    </div>
  );
}

const HV = "/images/home/projects/hover";
// Three side-by-side strips of an artwork (cut where the front screen starts and ends).
// `extras` are cut-out pieces (x, y, w, h on the artwork) layered behind the screens.
type Extra = { n: string; x: number; y: number; w: number; h: number; rest: number; d: number };
function Trio({ name, W, H, cuts, rest, extras = [] }: { name: string; W: number; H: number; cuts: [number, number]; rest: [number, number]; extras?: Extra[] }) {
  const [a, b] = cuts;
  const pct = (v: number) => (v / W) * 100;
  return (
    <div className="relative w-full" style={{ aspectRatio: `${W} / ${H}` }}>
      {extras.map((e) => (
        <Piece key={e.n} src={`${HV}/${name}-${e.n}.png`} w={e.w} h={e.h} left={pct(e.x)} width={pct(e.w)} top={(e.y / H) * 100} height={(e.h / H) * 100} rest={e.rest} d={e.d} />
      ))}
      <Piece src={`${HV}/${name}-left${name === "de" ? "-v2" : ""}.png`} w={a} h={H} left={0} width={pct(a)} rest={rest[1]} d={70} z={1} />
      <Piece src={`${HV}/${name}-right${name === "de" ? "-v2" : ""}.png`} w={W - b} h={H} left={pct(b)} width={pct(W - b)} rest={rest[1]} d={130} z={1} />
      <Piece src={`${HV}/${name}-center.png`} w={b - a} h={H} left={pct(a)} width={pct(b - a)} rest={rest[0]} d={0} z={2} />
    </div>
  );
}

// DoodleLearning's star and purple character (Harshita's full artwork) peek out from behind the top outer corners of the side phones, and
// spring up just after them.
const deExtras: Extra[] = [
  { n: "star-full", x: 270, y: 10, w: 245, h: 249, rest: 330, d: 200 },
  { n: "char-full", x: 1890, y: -60, w: 228, h: 304, rest: 330, d: 250 },
];

// Bloom: the elements of Harshita's Figma card ("Hero · Bloom floating"), cut out of its hover state and laid back on
// the card's gradient at their hover positions (x, y, w, h on the 1200 x 1200 art). At rest each sits lower by `rest`
// card px, matching the resting card; on hover "Hi, I'm Bloom" springs up first and the rest follow.
const bloomBits = [
  { n: "hi", x: 374, y: 562, w: 558, h: 560, rest: 54, d: 0, z: 2 },
  { n: "breathe", x: 36, y: 676, w: 270, h: 268, rest: 56, d: 50, z: 1 },
  { n: "flower", x: 896, y: 428, w: 276, h: 280, rest: 61, d: 90, z: 1 },
  { n: "watch", x: 318, y: 336, w: 182, h: 184, rest: 64, d: 130, z: 1 },
  { n: "checkin", x: 612, y: 336, w: 280, h: 116, rest: 65, d: 170, z: 1 },
  { n: "journal", x: 246, y: 578, w: 134, h: 94, rest: 61, d: 200, z: 1 },
  { n: "home", x: 1004, y: 760, w: 166, h: 118, rest: 55, d: 230, z: 3 },
  { n: "clear", x: 88, y: 1004, w: 322, h: 96, rest: 51, d: 260, z: 3 },
];

function Art({ slug }: { slug: string }) {
  switch (slug) {
    case "doodlelearning":
      return (
        <>
          <div className="absolute inset-0 bg-[linear-gradient(rgb(156,204,255)_0%,rgb(0,117,242)_100%)]" />
          <Image src="/images/home/hero/de-logo.png" alt="Discovery Education" width={330} height={77} className="absolute left-1/2 top-[40px] h-[38px] w-auto -translate-x-1/2" />
          <Reveal className="absolute bottom-[-8px] left-[-46px] w-[548px]">
            <Trio name="de" W={2400} H={1313} cuts={[844, 1538]} rest={[110, 210]} extras={deExtras} />
          </Reveal>
        </>
      );
    case "soldesignsystem":
      return (
        <>
          <Image src="/images/case-studies/soldesignsystem/hero/hero-bg.jpeg" alt="" fill sizes="456px" className="object-cover" />
          <Image src="/images/home/projects/sol-logo.png" alt="SoL" width={389} height={120} className="absolute left-1/2 top-[28px] h-[40px] w-auto -translate-x-1/2" />
          <Reveal className="absolute bottom-[-8px] left-[-40px] w-[536px]">
            <Trio name="sol" W={3380} H={2046} cuts={[1120, 2240]} rest={[110, 210]} />
          </Reveal>
        </>
      );
    case "soakmaster":
      // The dashboard rises as one sheet, so it never comes apart.
      return (
        <>
          <div className="absolute inset-0 bg-[linear-gradient(rgb(18,20,41)_0%,rgb(43,56,98)_26.5537%,rgb(77,89,132)_44.0157%,rgb(157,150,184)_71.1342%,rgb(218,202,228)_87.1094%,rgb(255,255,255)_100%)]" />
          <Image src="/images/home/projects/soakmaster-logo-hpe.png" alt="HPE" width={527} height={179} className="absolute left-[187px] top-[35px] h-[54px] w-[82px] object-contain" />
          <Reveal className="absolute left-[16px] top-[118px] w-[424px]">
            <div className="relative w-full" style={{ aspectRatio: "1440 / 1653" }}>
              <Piece src="/images/home/projects/soakmaster-dashboard.png" w={1440} h={1653} rest={130} d={0} className="rounded-[8px] shadow-[0_8px_40px_rgba(18,20,41,0.25)]" />
            </div>
          </Reveal>
        </>
      );
    case "bloom":
      // The art is square and bottom-aligned, as the original card image was (top 23px cropped).
      return (
        <div className="absolute inset-x-0 bottom-0 aspect-square">
          {/* Blush to orchid to deep plum, with a soft pink glow behind "Hi, I'm Bloom" and a faint light at the top. */}
          <div className="absolute inset-0 bg-[radial-gradient(60%_42%_at_54%_72%,rgba(255,176,226,0.55),transparent_70%),radial-gradient(70%_35%_at_50%_0%,rgba(255,255,255,0.7),transparent_70%),linear-gradient(180deg,#fdf4f6_0%,#f4d3ea_26%,#dfa5e2_50%,#9c4f98_74%,#4a1438_92%,#2c0a22_100%)]" />
          {bloomBits.map((b) => (
            <Piece
              key={b.n}
              src={`${HV}/bloom-${b.n}.png`}
              w={b.w}
              h={b.h}
              left={(b.x / 1200) * 100}
              top={(b.y / 1200) * 100}
              width={(b.w / 1200) * 100}
              height={(b.h / 1200) * 100}
              rest={b.rest}
              d={b.d}
              z={b.z}
            />
          ))}
        </div>
      );
    case "targetgauge":
      // Placeholder card until its artwork exists: the case study's gradient, its name, and a still from its hero
      // film that rises on hover like the other cards' screens.
      return (
        <>
          <div className="absolute inset-0 bg-[linear-gradient(rgb(156,204,255)_0%,rgb(0,117,242)_100%)]" />
          <p className="absolute inset-x-0 top-[36px] text-center font-display text-[30px] font-medium leading-none text-white">Target Gauge</p>
          <Reveal className="absolute left-[28px] top-[150px] w-[400px]">
            <div className="relative w-full" style={{ aspectRatio: "1600 / 900" }}>
              <Piece src="/images/case-studies/targetgauge/video-poster.jpg" w={1600} h={900} rest={110} d={0} className="rounded-[10px] shadow-[0_8px_40px_rgba(18,20,41,0.25)]" />
            </div>
          </Reveal>
        </>
      );
    case "mysteryscience":
      // Harshita's placeholder cover: the "Mystery Ed, an accessible design system" title on sand, with the map of
      // components resting low and springing up on hover.
      return (
        <>
          <div className="absolute inset-0 bg-[#f5f4ef]" />
          <Image src="/images/home/projects/mystery-cover.png" alt="Mystery Ed: an accessible design system" width={1410} height={610} sizes="456px" className="absolute left-0 top-[4px] w-[456px]" />
          <Reveal className="absolute left-[78px] top-[196px] w-[300px]">
            <div className="relative w-full" style={{ aspectRatio: "1004 / 860" }}>
              <Piece src="/images/home/projects/mystery-components.png" w={1004} h={860} rest={90} d={0} />
            </div>
          </Reveal>
        </>
      );
    default:
      return null;
  }
}

// Cards whose case study isn't ready yet: not clickable, and a "Coming soon" tag follows the pointer over them
// (touch screens, which can't hover, see the tag pinned in the corner instead).
// Title and tag lines under a card (Figma: 16 below the cover, Raleway SemiBold 12/16 -1% title, Regular 10/14 #6a6a6a tags, 4 apart).
export function CardText({ title, tags, children }: { title: string; tags: string[]; children?: ReactNode }) {
  return (
    <div className="mt-4 flex flex-col gap-1">
      <p className="font-body text-[12px] font-semibold leading-[16px] tracking-[-0.01em] text-black">
        {title}
        {children}
      </p>
      <p className="font-body text-[10px] leading-[14px] text-[#6a6a6a]">{tags.join(" • ")}</p>
    </div>
  );
}

export const comingSoon = ["targetgauge", "mysteryscience"];

export default function ProjectCard({ project }: { project: Project }) {
  const body = (
    <>
      <div className="overflow-hidden rounded-[8px]">
        <Fit w={456} h={433} grow>
          <div className="relative h-[433px] w-[456px] overflow-hidden rounded-[8px]">
            <Art slug={project.slug} />
            {!comingSoon.includes(project.slug) && <Arrow />}
          </div>
        </Fit>
      </div>
      <CardText title={project.title} tags={project.tags} />
    </>
  );
  if (comingSoon.includes(project.slug)) {
    return <ComingSoon className="group block w-full">{body}</ComingSoon>;
  }
  return (
    <Link href={project.href} className="group block w-full">
      {body}
    </Link>
  );
}
