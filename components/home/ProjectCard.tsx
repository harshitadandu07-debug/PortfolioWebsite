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
      className="ht-project-arrow absolute left-[392px] top-[44px] size-[30px] p-[3px] transition-transform duration-300 ease-out group-hover:rotate-45 group-focus-visible:rotate-45 motion-reduce:transition-none"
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
      <Image src={src} alt="" width={w} height={h} sizes="640px" className={`h-full w-full max-w-none ${className}`} />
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

// Target Gauge's cut-outs (x, y, w, h on a 1590x825 artwork), back to front. The girl waits below the card's edge, and
// the plus is cut where it tucks behind the tablet's screen.
const tgPieces: Extra[] = [
  { n: "tablet", x: 223, y: 19, w: 992, h: 749, rest: 90, d: 0 },
  { n: "plus", x: 1137, y: 161, w: 95, h: 123, rest: 90, d: 250 },
  { n: "girl", x: 964, y: 468, w: 526, h: 182, rest: 150, d: 130 },
  { n: "star", x: 80, y: 203, w: 86, h: 88, rest: 90, d: 300 },
  { n: "tile", x: 35, y: 254, w: 405, h: 202, rest: 90, d: 70 },
  { n: "robot", x: 89, y: 416, w: 216, h: 325, rest: 90, d: 190 },
];

function Art({ slug }: { slug: string }) {
  switch (slug) {
    case "doodlelearning":
      return (
        <>
          <div className="absolute inset-0 bg-[linear-gradient(rgb(156,204,255)_0%,rgb(0,117,242)_100%)]" />
          <Image src="/images/home/projects/v2/doodlelearning-logo.png" alt="DoodleLearning by Discovery Education" width={256} height={46} className="absolute left-[144px] top-[43px] h-[30px] w-[168px]" />
          <Reveal className="absolute left-[-46px] top-[141px] w-[548px]">
            <Trio name="de" W={2400} H={1313} cuts={[844, 1538]} rest={[110, 210]} extras={deExtras} />
          </Reveal>
        </>
      );
    case "soldesignsystem":
      return (
        <>
          <Image src="/images/case-studies/soldesignsystem/hero/hero-bg.jpeg" alt="" fill sizes="456px" className="object-cover" />
          <Image src="/images/home/projects/sol-logo.png" alt="SoL" width={389} height={120} className="absolute left-1/2 top-[28px] h-[40px] w-auto -translate-x-1/2" />
          <Reveal className="absolute left-[-40px] top-[59px] w-[536px]">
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
      // Harshita's Figma card (Homepage page, "Case study card / Bloom"): blush-to-sky gradient, the "bloom" wordmark,
      // and the charms resting 59px low; on hover they rise together into the full composition.
      return (
        <>
          <div className="absolute inset-0 bg-[linear-gradient(180deg,#f68a98_0%,#f1dde1_45%,#9fd8f6_100%)]" />
          <Image src="/images/home/projects/v2/bloom-logo.png" alt="Bloom" width={240} height={132} className="absolute left-[181px] top-[37px] h-[44px] w-[80px]" />
          <div className="absolute left-0 top-0 h-[456px] w-[456px]">
            <Piece src="/images/home/projects/v2/bloom-art.png" w={1368} h={1368} rest={59} d={0} />
          </div>
        </>
      );
    case "targetgauge":
      // Harshita's Figma card (852:13675): the DoodleLearning gradient and logo. At rest the pieces sit where the Figma
      // card has them; on hover the tablet springs up first, then the pieces around it one after another.
      return (
        <>
          <div className="absolute inset-0 bg-[linear-gradient(rgb(156,204,255)_0%,rgb(0,117,242)_100%)]" />
          <Image src="/images/home/projects/v2/doodlelearning-logo.png" alt="DoodleLearning by Discovery Education" width={256} height={46} className="absolute left-[144px] top-[43px] h-[30px] w-[168px]" />
          <div className="absolute left-[6px] top-[90px] h-[275px] w-[530px]">
            {tgPieces.map((e) => (
              <Piece key={e.n} src={`${HV}/tg-${e.n}.png`} w={e.w} h={e.h} left={(e.x / 1590) * 100} width={(e.w / 1590) * 100} top={(e.y / 825) * 100} height={(e.h / 825) * 100} rest={e.rest} d={e.d} />
            ))}
          </div>
        </>
      );
    case "mysteryscience":
      // Harshita's Figma card ("Case study card / Mystery Science"): lilac-to-sand gradient, the Discovery Education x Mystery Ed logos, and
      // the design-system pieces resting 75px low, rising together on hover.
      return (
        <>
          <div className="absolute inset-0 bg-[linear-gradient(180deg,#cbaff6_0%,#f4f4ee_100%)]" />
          <Image src="/images/home/projects/v2/discovery-x-mystery-logo.png" alt="Discovery Education x Mystery Ed" width={852} height={140} className="absolute left-[122px] top-[40px] h-[35px] w-[213px]" />
          <div className="absolute left-[7px] top-[111px] h-[340px] w-[419px]">
            <Piece src="/images/home/projects/v2/mystery-art.png" w={1257} h={1020} rest={75} d={0} />
          </div>
        </>
      );
    default:
      return null;
  }
}

// Cards whose case study isn't ready yet: not clickable, and a "Coming soon" tag follows the pointer over them
// (touch screens, which can't hover, see the tag pinned in the corner instead).
// Title and tag lines under a card (Figma: 24 below the cover, Medium 16/22 -1% title (bumped from Figma 12/16 at Harshita's request), Regular 14/20 #6a6a6a tags, 4 apart).
export function CardText({ title, tags, children }: { title: string; tags: string[]; children?: ReactNode }) {
  return (
    <div className="mt-6 flex flex-col gap-1">
      <p className="ht-project-title font-body text-[16px] font-medium leading-[22px] tracking-[-0.01em] text-black">
        {title}
        {children}
      </p>
      <p className="ht-project-tags type-body-xs text-[#6a6a6a]">{tags.join(" • ")}</p>
    </div>
  );
}

export const comingSoon: string[] = [];

export default function ProjectCard({ project }: { project: Project }) {
  const body = (
    <>
      <div className="overflow-hidden rounded-[8px]">
        <Fit w={456} h={340} grow>
          <div className="relative h-[340px] w-[456px] overflow-hidden rounded-[8px]">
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
