import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/content/home";
import Fit from "@/components/ui/Fit";
import Reveal from "./Reveal";

function ArrowCircle() {
  return (
    <svg className="absolute right-[34px] top-[44px]" width="30" height="30" viewBox="0 0 30 30" fill="none" aria-hidden="true">
      <circle cx="15" cy="15" r="13.5" stroke="#fff" strokeWidth="2" />
      <path d="M11 19L19 11M12.5 11H19v6.5" stroke="#fff" strokeWidth="2" strokeLinecap="square" />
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
      <Image src={src} alt="" width={w} height={h} sizes="200px" className={`h-full w-full max-w-none ${className}`} />
    </div>
  );
}

const HV = "/images/home/projects/hover";
// Three side-by-side strips of an artwork (cut where the front screen starts and ends).
function Trio({ name, W, H, cuts, rest }: { name: string; W: number; H: number; cuts: [number, number]; rest: [number, number] }) {
  const [a, b] = cuts;
  const pct = (v: number) => (v / W) * 100;
  return (
    <div className="relative w-full" style={{ aspectRatio: `${W} / ${H}` }}>
      <Piece src={`${HV}/${name}-left.png`} w={a} h={H} left={0} width={pct(a)} rest={rest[1]} d={70} />
      <Piece src={`${HV}/${name}-right.png`} w={W - b} h={H} left={pct(b)} width={pct(W - b)} rest={rest[1]} d={130} />
      <Piece src={`${HV}/${name}-center.png`} w={b - a} h={H} left={pct(a)} width={pct(b - a)} rest={rest[0]} d={0} z={1} />
    </div>
  );
}

const bloomTiles = [
  { file: "hi-im-bloom", x: 106, y: 132, size: 244, rest: 110, d: 0, z: 2 },
  { file: "what-would-you-like", x: 26, y: 112, size: 112, rest: 190, d: 60, z: 1 },
  { file: "passing-clouds", x: 318, y: 96, size: 112, rest: 190, d: 110, z: 1 },
  { file: "how-did-it-feel", x: 6, y: 262, size: 124, rest: 230, d: 160, z: 3 },
  { file: "tea-helped", x: 326, y: 250, size: 124, rest: 230, d: 210, z: 3 },
];

// A round Bloom screen. The exports carry a white backdrop, so each sits in a white-rimmed circle (as in the hero).
function Tile({ file, x, y, size, rest, d, z }: (typeof bloomTiles)[number]) {
  const k = size / 300;
  return (
    <div
      className={piece}
      style={{ left: x, top: y, width: size, height: size, zIndex: z, ["--rest" as string]: `${rest}px`, ["--d" as string]: `${d}ms` }}
    >
      <div className="relative h-full w-full overflow-hidden rounded-full border-[3px] border-white shadow-[0_8px_18px_rgba(47,7,16,0.25)]">
        <Image
          src={`/images/case-studies/bloom/hero/${file}.png`}
          alt=""
          width={356}
          height={356}
          sizes={`${Math.round(size * 1.2)}px`}
          className="absolute max-w-none"
          style={{ left: -32 * k, top: -24 * k, width: 356 * k, height: 356 * k }}
        />
      </div>
    </div>
  );
}

function Art({ slug }: { slug: string }) {
  switch (slug) {
    case "doodlelearning":
      return (
        <>
          <div className="absolute inset-0 bg-[linear-gradient(rgb(156,204,255)_0%,rgb(0,117,242)_100%)]" />
          <Image src="/images/home/hero/de-logo.png" alt="Discovery Education" width={330} height={77} className="absolute left-1/2 top-[40px] h-[38px] w-auto -translate-x-1/2" />
          <Reveal className="absolute left-[-46px] top-[112px] w-[548px]">
            <Trio name="de" W={2400} H={1313} cuts={[844, 1538]} rest={[110, 210]} />
          </Reveal>
        </>
      );
    case "soldesignsystem":
      return (
        <>
          <Image src="/images/case-studies/soldesignsystem/hero/hero-bg.jpeg" alt="" fill sizes="456px" className="object-cover" />
          <Image src="/images/home/projects/sol-logo.png" alt="SoL" width={389} height={120} className="absolute left-1/2 top-[28px] h-[40px] w-auto -translate-x-1/2" />
          <Reveal className="absolute left-[-40px] top-[100px] w-[536px]">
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
      // Bloom's round screens (the same exports as its case study hero): "Hi, I'm Bloom" leads, then the smaller
      // screens around it spring up one after another.
      return (
        <>
          <div className="absolute inset-0 bg-[linear-gradient(180deg,#f8f5f0_0%,#e2ace6_45%,#2f0710_100%)]" />
          <p className="absolute left-1/2 top-[34px] -translate-x-1/2 font-display text-[40px] leading-none text-[#2f0710]">Bloom</p>
          {bloomTiles.map((t) => (
            <Tile key={t.file} {...t} />
          ))}
        </>
      );
    default:
      return null;
  }
}

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <Link href={project.href} className="group mx-auto block w-full max-w-[456px]">
      <div className="overflow-hidden rounded-[8px]">
        <Fit w={456} h={433}>
          <div className="relative h-[433px] w-[456px] overflow-hidden rounded-[8px]">
            <Art slug={project.slug} />
            <ArrowCircle />
          </div>
        </Fit>
      </div>
      <p className="mt-4 font-body text-[18px] font-semibold leading-[1.3] md:mt-[24px] md:text-[20px] md:leading-[24px]">{project.title}</p>
      <p
        className="mt-3 overflow-hidden font-body text-[15px] leading-[1.4] text-muted md:mt-[24px] md:whitespace-nowrap md:text-[18px] md:leading-[21.6px]"
      >
        {project.tags.map((t, i) => (
          <span key={t}>
            {i > 0 && <strong className="whitespace-pre font-bold">{" • "}</strong>}
            {t}
          </span>
        ))}
      </p>
    </Link>
  );
}
