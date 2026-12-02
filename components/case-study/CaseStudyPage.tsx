import Image from "next/image";
import type { CaseStudyData } from "@/content/case-studies/types";
import ContactFooter from "@/components/layout/ContactFooter";
import Fit from "@/components/ui/Fit";
import { caseStudySections } from "@/content/case-studies/sections";
import Blocks from "./Blocks";
import NextStory from "./NextStory";
import SideNav from "./SideNav";
import RailSideNav from "./RailSideNav";

// Every case study uses the slim section rail first built for Bloom (`nav="card"` keeps the old floating card) and
// ends with the shared NextStory card.
export default function CaseStudyPage({ data, nav = "rail" }: { data: CaseStudyData; nav?: "card" | "rail" }) {
  const { hero } = data;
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
      <NextStory current={data.slug} />
      <ContactFooter />
    </main>
  );
}
