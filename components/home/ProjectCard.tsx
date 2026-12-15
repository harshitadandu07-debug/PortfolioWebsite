import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/content/home";
import Fit from "@/components/ui/Fit";
import Reveal from "./Reveal";

function ArrowCircle({ color = "#fff" }: { color?: string }) {
  return (
    <svg className="absolute right-[34px] top-[44px]" width="30" height="30" viewBox="0 0 30 30" fill="none" aria-hidden="true">
      <circle cx="15" cy="15" r="13.5" stroke={color} strokeWidth="2" />
      <path d="M11 19L19 11M12.5 11H19v6.5" stroke={color} strokeWidth="2" strokeLinecap="square" />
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
    case "mysteryscience": {
      // Placeholder cards until their artwork exists: the case study's gradient, its name, and a still from its hero
      // film that rises on hover like the other cards' screens.
      const tg = slug === "targetgauge";
      return (
        <>
          <div className={`absolute inset-0 ${tg ? "bg-[linear-gradient(rgb(156,204,255)_0%,rgb(0,117,242)_100%)]" : "bg-[linear-gradient(#f3f2ee_0%,#e6e2d6_100%)]"}`} />
          <p className={`absolute inset-x-0 top-[36px] text-center font-display text-[30px] font-medium leading-none ${tg ? "text-white" : "text-[#1d2a5b]"}`}>
            {tg ? "Target Gauge" : "Mystery Science"}
          </p>
          <Reveal className="absolute left-[28px] top-[150px] w-[400px]">
            <div className="relative w-full" style={{ aspectRatio: "1600 / 900" }}>
              <Piece
                src={`/images/case-studies/${slug}/video-poster.jpg`}
                w={1600}
                h={900}
                rest={110}
                d={0}
                className="rounded-[10px] shadow-[0_8px_40px_rgba(18,20,41,0.25)]"
              />
            </div>
          </Reveal>
        </>
      );
    }
    default:
      return null;
  }
}

// A Garden piece: its video on a soft backdrop. Portrait phone recordings sit whole in the middle; landscape ones fill
// the card.
function MediaArt({ media }: { media: NonNullable<Project["media"]> }) {
  return (
    <>
      <div className="absolute inset-0 bg-[linear-gradient(#f3f2ee_0%,#e6e2d6_100%)]" />
      <video
        src={media.src}
        poster={media.poster}
        aria-label={media.alt}
        muted
        loop
        playsInline
        autoPlay
        preload="metadata"
        className={
          media.portrait
            ? "absolute left-1/2 top-[40px] h-[calc(100%-80px)] w-auto -translate-x-1/2 rounded-[14px] shadow-[0_8px_40px_rgba(18,20,41,0.2)] transition-transform duration-500 group-hover:scale-[1.03]"
            : "absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        }
      />
    </>
  );
}

export default function ProjectCard({ project }: { project: Project }) {
  const external = project.href.startsWith("http");
  return (
    <Link
      href={project.href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={`group mx-auto block w-full ${project.wide ? "" : "max-w-[456px]"}`}
    >
      <div className="overflow-hidden rounded-[8px]">
        {project.wide && project.media ? (
          <div className="relative aspect-[16/9] w-full overflow-hidden rounded-[8px]">
            <MediaArt media={project.media} />
            <ArrowCircle color="#1d2a5b" />
          </div>
        ) : (
          <Fit w={456} h={433}>
            <div className="relative h-[433px] w-[456px] overflow-hidden rounded-[8px]">
              {project.media ? <MediaArt media={project.media} /> : <Art slug={project.slug} />}
              <ArrowCircle color={project.media?.portrait ? "#1d2a5b" : "#fff"} />
            </div>
          </Fit>
        )}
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
