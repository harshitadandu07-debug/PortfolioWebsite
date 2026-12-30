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
    <section id="work" className="cs-page mt-[24px] md:mt-[16px] lg:mt-[46px]">
      <div className="relative flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex items-center gap-[12px]">
          <Image className="ht-page-icon" src="/icons/icon-arrow-down.svg" alt="" width={30} height={30} />
          <h2 className="type-display-m">Select work</h2>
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
                  className={`ht-filter flex h-[28px] cursor-pointer items-center justify-center gap-[6px] rounded-[14px] border px-4 type-body-xs transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand ${
                    on ? "border-brand text-brand" : "border-muted/60 text-muted hover:border-brand/60 hover:text-brand"
                  }`}
                >
                  {f.label}
                  <span className="ht-filter-count type-body-xs tabular-nums opacity-70">{f.slugs.length}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>
      <div className="mt-10 grid w-full grid-cols-1 gap-y-12 md:mt-[20px] md:grid-cols-2 md:gap-x-[var(--gutter)] md:gap-y-[48px]">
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
