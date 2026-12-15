import { projects } from "@/content/home";
import ProjectCard, { comingSoon } from "@/components/home/ProjectCard";

// "Another story" block at the end of every case study. It shows the next project in the homepage order (wrapping
// around to the first), using the same card as the homepage so the two always match. Pages that aren't on the
// homepage (Saciva) continue to the first card after them in `fallback`.
export default function NextStory({ current, fallback = "soakmaster" }: { current: string; fallback?: string }) {
  // Coming-soon projects are skipped: their cards don't link anywhere yet.
  const ready = projects.filter((p) => !comingSoon.includes(p.slug) || p.slug === current);
  const i = ready.findIndex((p) => p.slug === current);
  const pool = ready.filter((p) => !comingSoon.includes(p.slug));
  const next = i >= 0 ? ready.slice(i + 1).concat(ready.slice(0, i)).find((p) => !comingSoon.includes(p.slug))! : pool.find((p) => p.slug === fallback) ?? pool[0];
  return (
    <section aria-labelledby="cs-next-title" className="mx-auto mt-20 flex flex-col items-center px-5 md:mt-28">
      <h2 id="cs-next-title" className="text-center font-body text-[20px] font-semibold leading-[1.4] text-black md:text-[24px]">
        Psst, you&apos;ve reached the end…how about another story?
      </h2>
      <div className="mt-8 w-full max-w-[456px] md:mt-9">
        <ProjectCard project={next} />
      </div>
    </section>
  );
}
