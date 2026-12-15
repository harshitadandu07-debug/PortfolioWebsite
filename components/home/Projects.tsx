import Image from "next/image";
import { filters, projects } from "@/content/home";
import ProjectCard from "./ProjectCard";

export default function Projects() {
  return (
    <section id="work" className="mx-auto mt-[24px] w-full max-w-[1200px] px-5 md:mt-[46px] md:px-0">
      <div className="relative flex flex-col gap-5 md:flex-row md:items-center md:justify-between md:px-[48px] lg:px-[126px]">
        <div className="flex items-center gap-[12px]">
          <Image src="/icons/icon-arrow-down.svg" alt="" width={23} height={30} />
          <h2 className="font-display text-[28px] font-medium leading-[1.2] md:text-[32px]">Selected Projects</h2>
        </div>
        <ul className="flex flex-wrap gap-2 md:gap-[12px] lg:gap-[16px]">
          {filters.map((f) => (
            <li key={f.label} className="flex h-[28px] items-center justify-center gap-[6px] rounded-[14px] border border-muted/60 px-4 font-body text-[14px] leading-[16.8px] tracking-[0.28px] text-muted">
              {f.label}
              <span className="text-[12px] tabular-nums opacity-70">{f.count}</span>
            </li>
          ))}
        </ul>
      </div>
      <div className="mx-auto mt-10 grid w-full max-w-[960px] grid-cols-1 gap-y-12 md:mt-[56px] md:grid-cols-2 md:gap-x-[48px] md:gap-y-[48px]">
        {projects.map((p) => (
          <ProjectCard key={p.slug} project={p} />
        ))}
      </div>
    </section>
  );
}
