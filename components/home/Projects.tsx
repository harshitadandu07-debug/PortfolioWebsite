"use client";

import Image from "next/image";
import { useState } from "react";
import { filters, gardenCards, projects } from "@/content/home";
import GardenCard from "./GardenCard";
import ComingSoon from "./ComingSoon";
import ProjectCard, { comingSoon } from "./ProjectCard";

export default function Projects() {
  const [active, setActive] = useState(filters[0].label);
  const { slugs, wide = [] } = filters.find((f) => f.label === active)!;
  return (
    <section id="work" className="mx-auto mt-[24px] w-full max-w-[1200px] px-5 md:mt-[46px] md:px-0">
      <div className="relative flex flex-col gap-5 md:flex-row md:items-center md:justify-between md:px-[48px] lg:px-[126px]">
        <div className="flex items-center gap-[12px]">
          <Image src="/icons/icon-arrow-down.svg" alt="" width={30} height={30} />
          <h2 className="font-display text-[28px] font-medium leading-[1.2] md:text-[32px]">Selected Projects</h2>
        </div>
        <ul className="flex flex-wrap gap-2 md:gap-[12px] lg:gap-[16px]" aria-label="Filter projects">
          {filters.map((f) => {
            const on = f.label === active;
            return (
              <li key={f.label}>
                <button
                  type="button"
                  aria-pressed={on}
                  onClick={() => setActive(f.label)}
                  className={`flex h-[28px] cursor-pointer items-center justify-center gap-[6px] rounded-[14px] border px-4 font-body text-[14px] leading-[16.8px] tracking-[0.28px] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand ${
                    on ? "border-brand text-brand" : "border-muted/60 text-muted hover:border-brand/60 hover:text-brand"
                  }`}
                >
                  {f.label}
                  <span className="text-[12px] tabular-nums opacity-70">{f.slugs.length}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>
      <div className="mx-auto mt-10 grid w-full max-w-[960px] grid-cols-1 gap-y-12 md:mt-[56px] md:grid-cols-2 md:gap-x-[48px] md:gap-y-[48px]">
        {slugs.map((slug) => {
          const p = projects.find((x) => x.slug === slug);
          const isWide = wide.includes(slug);
          if (p && isWide && p.video) {
            const card = <GardenCard key={slug} wide disabled={comingSoon.includes(slug)} card={{ slug, href: p.href, title: p.title, tags: p.tags, video: p.video }} />;
            return comingSoon.includes(slug) ? (
              <ComingSoon key={slug} className="md:col-span-2">
                {card}
              </ComingSoon>
            ) : (
              card
            );
          }
          if (p) return <ProjectCard key={slug} project={p} />;
          const g = gardenCards.find((x) => x.slug === slug);
          return g ? <GardenCard key={slug} card={g} wide={isWide} /> : null;
        })}
      </div>
    </section>
  );
}
