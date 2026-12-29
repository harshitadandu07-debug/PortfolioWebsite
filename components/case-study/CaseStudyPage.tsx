import Image from "next/image";
import type { CaseStudyData } from "@/content/case-studies/types";
import HomeFooter from "@/components/layout/HomeFooter";
import Fit from "@/components/ui/Fit";
import { caseStudySections } from "@/content/case-studies/sections";
import Blocks from "./Blocks";
import NextStory from "./NextStory";
import SideNav from "./SideNav";
import RailSideNav from "./RailSideNav";
import { type } from "./doodlelearning/tokens";

// Every case study uses the slim section rail first built for Bloom (`nav="card"` keeps the old floating card) and
// ends with the shared NextStory card.
export default function CaseStudyPage({ data, nav = "rail" }: { data: CaseStudyData; nav?: "card" | "rail" }) {
  const { hero } = data;
  const sections = caseStudySections[data.slug] ?? [];
  const anchors: Record<number, string[]> = {};
  sections.forEach((s) => { if (s.block >= 0) (anchors[s.block] ??= []).push(s.id); });
  return (
    <HomeFooter paper="white">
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
      <div className="cs-page" style={{ paddingTop: data.startGap }}>
        {data.overview && (
          <section id="cs-overview" className="cs-overview scroll-mt-[72px] pt-12 md:pt-16">
            <div className="min-w-0">
              <h1 className={type.title}>{data.overview.title}</h1>
              {data.overview.description.map((html, index) => (
                <p key={index} className={`${type.lead} ${index === 0 ? "mt-5" : "mt-4"}`} dangerouslySetInnerHTML={{ __html: html }} />
              ))}
              <a href={data.overview.jump} className="mt-8 inline-flex h-10 items-center rounded-full bg-[#3a60fe] px-5 type-body-s font-semibold text-white transition-colors hover:bg-[#2d4fe0]">Jump to solution</a>
            </div>
            <dl className="type-body-s space-y-6 text-[#3d3d3d] min-w-0">
              {data.overview.meta.map((m) => (
                <div key={m.label}>
                  <dt className={`${type.eyebrow} mb-2`}>{m.label}</dt>
                  {m.lines.map((line) => <dd key={line}>{line}</dd>)}
                </div>
              ))}
            </dl>
          </section>
        )}
        <Blocks blocks={data.blocks} anchors={anchors} />
      </div>
      <NextStory current={data.slug} />
    </main>
    </HomeFooter>
  );
}
