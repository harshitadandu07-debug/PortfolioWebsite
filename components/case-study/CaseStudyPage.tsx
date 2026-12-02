import Image from "next/image";
import Link from "next/link";
import type { CaseStudyData } from "@/content/case-studies/types";
import ContactFooter from "@/components/layout/ContactFooter";
import Fit from "@/components/ui/Fit";
import { caseStudySections } from "@/content/case-studies/sections";
import Blocks from "./Blocks";
import SideNav from "./SideNav";
import RailSideNav from "./RailSideNav";
import RichText from "./RichText";

// `nav="rail"` swaps the floating contents card for the slim section rail first built for Bloom.
export default function CaseStudyPage({ data, nextHref, nav = "card" }: { data: CaseStudyData; nextHref: string; nav?: "card" | "rail" }) {
  const { hero, next } = data;
  const sections = caseStudySections[data.slug] ?? [];
  const anchors: Record<number, string[]> = {};
  sections.forEach((s) => (anchors[s.block] ??= []).push(s.id));
  return (
    <main className="bg-white">
      {sections.length > 0 && (nav === "rail" ? <RailSideNav sections={sections} /> : <SideNav sections={sections} />)}
      {hero && (
        <section className="relative w-full overflow-hidden" style={{ background: hero.gradient ?? undefined }}>
          {hero.layers
            .filter((l) => l.w > 1400)
            .map((l, i) => (
              <Image key={i} src={l.src} alt="" fill sizes="100vw" priority className="object-cover" />
            ))}
          <Fit w={1440} h={hero.h} minScale={0.55}>
            {hero.layers
              .filter((l) => l.w <= 1400)
              .map((l, i) => (
                <Image key={i} src={l.src} alt="" width={l.w} height={l.h} priority className="absolute max-w-none" style={{ left: l.x, top: l.y, width: l.w, height: l.h }} />
              ))}
          </Fit>
        </section>
      )}
      <div className="mx-auto w-full max-w-[1008px] px-5 min-[1060px]:px-0" style={{ paddingTop: data.startGap }}>
        <Blocks blocks={data.blocks} anchors={anchors} />
      </div>
      <section className="mx-auto flex flex-col items-center px-5" style={{ marginTop: `min(${next.gapBefore}px, 12vw)` }}>
        <RichText html={next.heading} style={next.headingStyle} className="m-0 text-center" />
        {next.image && next.imageSize && (
          <Link href={nextHref} className="block" style={{ marginTop: next.imageGap, width: "100%", maxWidth: next.imageSize[0] }}>
            <Image src={next.image} alt="" width={next.imageSize[0]} height={next.imageSize[1]} className="block h-auto w-full" />
            {next.titleStyle && <RichText html={next.title} style={next.titleStyle} className="m-0" extra={{ marginTop: next.titleGap }} />}
            {next.tagsStyle && <RichText html={next.tags} style={next.tagsStyle} className="m-0" extra={{ marginTop: next.tagsGap }} />}
          </Link>
        )}
      </section>
      <ContactFooter />
    </main>
  );
}
