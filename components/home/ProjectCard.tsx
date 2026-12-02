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

// Each card uses the artwork from its case study's hero. Every card slides its UI up into
// place when the card scrolls into view and lift slightly on hover.
const lift = "origin-bottom transition-transform duration-500 ease-out group-hover:-translate-y-2 group-hover:scale-[1.03] motion-reduce:transition-none";

const BLOOM_TILES: { file: string; x: number; y: number }[] = [
  { file: "what-happened", x: 92, y: 66 },
  { file: "passing-clouds", x: 236, y: 66 },
  { file: "lattice", x: 20, y: 190 },
  { file: "hi-im-bloom", x: 164, y: 190 },
  { file: "what-would-you-like", x: 308, y: 190 },
  { file: "moments", x: 92, y: 314 },
  { file: "how-it-felt", x: 236, y: 314 },
];

function Art({ slug }: { slug: string }) {
  switch (slug) {
    case "doodlelearning":
      return (
        <>
          <div className="absolute inset-0 bg-[linear-gradient(rgb(156,204,255)_0%,rgb(0,117,242)_100%)]" />
          <Image src="/images/home/hero/de-logo.png" alt="Discovery Education" width={330} height={77} className="absolute left-1/2 top-[40px] h-[38px] w-auto -translate-x-1/2" />
          <Reveal className="absolute left-[8px] top-[208px] w-[440px]">
            <div className={lift}>
              <Image src="/images/case-studies/doodlelearning/hero/hero-ui-01.png" alt="" width={16292} height={8916} sizes="440px" className="h-auto w-full max-w-none" />
            </div>
          </Reveal>
        </>
      );
    case "soldesignsystem":
      return (
        <>
          <Image src="/images/case-studies/soldesignsystem/hero/hero-bg.jpeg" alt="" fill sizes="456px" className="object-cover" />
          <Image src="/images/home/projects/sol-logo.png" alt="SoL" width={389} height={120} className="absolute left-1/2 top-[28px] h-[40px] w-auto -translate-x-1/2" />
          <Reveal className="absolute left-[8px] top-[184px] w-[440px]">
            <div className={lift}>
              <Image src="/images/case-studies/soldesignsystem/hero/hero-ui.png" alt="" width={3380} height={2046} sizes="440px" className="h-auto w-full max-w-none" />
            </div>
          </Reveal>
        </>
      );
    case "soakmaster":
      return (
        <>
          <div className="absolute inset-0 bg-[linear-gradient(rgb(18,20,41)_0%,rgb(43,56,98)_26.5537%,rgb(77,89,132)_44.0157%,rgb(157,150,184)_71.1342%,rgb(218,202,228)_87.1094%,rgb(255,255,255)_100%)]" />
          <Image src="/images/home/projects/soakmaster-logo-hpe.png" alt="HPE" width={527} height={179} className="absolute left-[187px] top-[35px] h-[54px] w-[82px] object-contain" />
          <Reveal className="absolute left-[18px] top-[196px] w-[420px]">
            <div className={lift}>
              <Image src="/images/home/projects/soakmaster-dashboard.png" alt="" width={1440} height={1653} sizes="420px" className="h-auto w-full max-w-none rounded-[8px] shadow-[0_1.42px_50px_rgba(97,74,68,0.06)]" />
            </div>
          </Reveal>
        </>
      );
    case "bloom":
      return (
        <>
          <div className="absolute inset-0 bg-[linear-gradient(180deg,#f8f5f0_0%,#e2ace6_45%,#2f0710_100%)]" />
          {BLOOM_TILES.map((t, i) => (
            <Reveal key={t.file} className="absolute" style={{ left: t.x, top: t.y, width: 128, height: 128 }} delay={i * 70}>
              <div className={`h-full w-full overflow-hidden rounded-full border-[3px] border-white shadow-[0_6px_14px_rgba(0,0,0,0.25)] ${lift}`}>
                <Image
                  src={`/images/case-studies/bloom/hero/${t.file}.png`}
                  alt=""
                  width={356}
                  height={356}
                  sizes="160px"
                  className="relative max-w-none"
                  style={{ left: -14, top: -11, width: 152, height: 152 }}
                />
              </div>
            </Reveal>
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
