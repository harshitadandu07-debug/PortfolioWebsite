"use client";

import { useEffect, useState } from "react";
import SideNav from "@/components/case-study/SideNav";

// Rail-style section nav shared by the case studies (after ritikarramesh.com/soma). On wide screens a thin rail sits
// in the left margin with one tick per section: sections you've read are drawn dark and joined to the rail, the
// current one gets a pill in the site blue, upcoming ones stay light. The current section's label always shows (in the
// nav blue); the others slide out on hover or keyboard focus. Labels use Figma's Raleway/Body (Regular 10/14).
// Smaller screens keep the site's usual floating section pill. Each section needs an element with id `cs-<id>`.

type Item = { id: string; label: string };

const ROW = 28; // px per section

export default function RailSideNav({ sections }: { sections: Item[] }) {
  const [active, setActive] = useState(0);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const line = window.innerHeight * 0.35;
      let current = 0;
      sections.forEach((s, i) => {
        const el = document.getElementById(`cs-${s.id}`);
        if (el && el.getBoundingClientRect().top <= line) current = i;
      });
      setActive(current);
      // Reveal the section navigation only after the hero has scrolled
      // above the fixed header. Deep links into the story show it immediately.
      const overview = document.getElementById("cs-overview");
      setShown(overview ? overview.getBoundingClientRect().top <= 80 : window.scrollY > window.innerHeight * 0.6);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [sections]);

  const go = (id: string) => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    document.getElementById(`cs-${id}`)?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  };

  const height = sections.length * ROW;
  const pillTop = active * ROW + ROW / 2;

  return (
    <>
      <div className={`transition-opacity duration-300 motion-reduce:transition-none xl:hidden ${shown ? "opacity-100" : "invisible opacity-0"}`}>
        <SideNav sections={sections.map((s) => ({ ...s, block: 0 }))} />
      </div>

      <nav aria-label="Case study sections" className={`group/nav pointer-events-none fixed left-6 top-1/2 z-40 hidden -translate-y-1/2 transition-opacity duration-300 motion-reduce:transition-none xl:block ${shown ? "opacity-100" : "invisible opacity-0"}`}>
        <div className="relative rounded-r-[12px] py-2 pr-4 transition-colors duration-300 group-hover/nav:bg-white/90 group-hover/nav:shadow-[0_10px_30px_rgba(0,0,0,0.08)] group-hover/nav:backdrop-blur group-focus-within/nav:bg-white/90 group-focus-within/nav:shadow-[0_10px_30px_rgba(0,0,0,0.08)] motion-reduce:transition-none">
          {/* Hover target while collapsed, so the hidden labels never block clicks on the page. */}
          <span aria-hidden className="pointer-events-auto absolute inset-y-0 left-0 w-[36px]" />
          {/* Rail: dark up to the current section, light after it. */}
          <span aria-hidden className="absolute left-[10px] top-2 w-[1px] bg-[#d6d3cb]" style={{ height }} />
          <span aria-hidden className="absolute left-[10px] top-2 w-[1px] bg-[#4a3f35] transition-[height] duration-300 motion-reduce:transition-none" style={{ height: pillTop }} />
          {/* Current-section pill. */}
          <span
            aria-hidden
            className="absolute left-[8px] h-[18px] w-[5px] -translate-y-1/2 rounded-full bg-brand shadow-[0_0_0_3px_#fff] transition-[top] duration-300 motion-reduce:transition-none"
            style={{ top: 8 + pillTop }}
          />
          <ol className="relative m-0 list-none p-0">
            {sections.map((s, i) => {
              const read = i < active;
              const current = i === active;
              return (
                <li key={s.id} className="relative flex items-center" style={{ height: ROW }}>
                  <span
                    aria-hidden
                    className={`absolute left-[11px] h-[1px] transition-[width,background-color] duration-300 motion-reduce:transition-none ${
                      read ? "w-[16px] bg-[#4a3f35]" : current ? "w-0" : "w-[10px] bg-[#d6d3cb]"
                    }`}
                  />
                  <button
                    type="button"
                    onClick={() => go(s.id)}
                    aria-current={current ? "true" : undefined}
                    className={`ml-[34px] cursor-pointer whitespace-nowrap rounded-[4px] text-left font-body text-[10px] font-normal leading-[14px] transition-[opacity,color] duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand motion-reduce:transition-none ${
                      current
                        ? "pointer-events-auto text-[#0071bc] opacity-100"
                        : `pointer-events-none opacity-0 group-hover/nav:pointer-events-auto group-hover/nav:opacity-100 group-focus-within/nav:pointer-events-auto group-focus-within/nav:opacity-100 ${read ? "text-[#2b2520]" : "text-[#6b7773] hover:text-[#2b2520]"}`
                    }`}
                  >
                    {s.label}
                  </button>
                </li>
              );
            })}
          </ol>
        </div>
      </nav>
    </>
  );
}
