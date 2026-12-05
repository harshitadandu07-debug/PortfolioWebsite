"use client";

import { useEffect, useState } from "react";
import SideNav from "@/components/case-study/SideNav";

// Rail-style section nav shared by the case studies (after ritikarramesh.com/soma). On wide screens a thin rail sits
// in the left margin with one tick per section: sections you've read are drawn dark and joined to the rail, the
// current one gets a pill in the site blue, upcoming ones stay light. Labels slide out on hover or keyboard focus.
// Smaller screens keep the site's usual floating section pill. Each section needs an element with id `cs-<id>`.

type Item = { id: string; label: string };

const ROW = 44; // px per section

export default function RailSideNav({ sections }: { sections: Item[] }) {
  const [active, setActive] = useState(0);
  const [shown, setShown] = useState(false); // hidden over the hero so it never covers the hero labels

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
      setShown(window.scrollY > window.innerHeight * 0.6);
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
      <div className="xl:hidden">
        <SideNav sections={sections.map((s) => ({ ...s, block: 0 }))} />
      </div>

      <nav aria-label="Case study sections" className={`group/nav pointer-events-none fixed left-6 top-1/2 z-40 hidden -translate-y-1/2 transition-opacity duration-300 motion-reduce:transition-none xl:block ${shown ? "opacity-100" : "invisible opacity-0"}`}>
        <div className="relative rounded-r-[16px] py-3 pr-6 transition-colors duration-300 group-hover/nav:bg-white/90 group-hover/nav:shadow-[0_10px_30px_rgba(0,0,0,0.08)] group-hover/nav:backdrop-blur group-focus-within/nav:bg-white/90 group-focus-within/nav:shadow-[0_10px_30px_rgba(0,0,0,0.08)] motion-reduce:transition-none">
          {/* Hover target while collapsed, so the hidden labels never block clicks on the page. */}
          <span aria-hidden className="pointer-events-auto absolute inset-y-0 left-0 w-[44px]" />
          {/* Rail: dark up to the current section, light after it. */}
          <span aria-hidden className="absolute left-[10px] top-3 w-[1.5px] bg-[#d6d3cb]" style={{ height }} />
          <span aria-hidden className="absolute left-[10px] top-3 w-[1.5px] bg-[#4a3f35] transition-[height] duration-300 motion-reduce:transition-none" style={{ height: pillTop }} />
          {/* Current-section pill. */}
          <span
            aria-hidden
            className="absolute left-[7px] h-[30px] w-[8px] -translate-y-1/2 rounded-full bg-brand shadow-[0_0_0_3px_#fff] transition-[top] duration-300 motion-reduce:transition-none"
            style={{ top: 12 + pillTop }}
          />
          <ol className="relative m-0 list-none p-0">
            {sections.map((s, i) => {
              const read = i < active;
              const current = i === active;
              return (
                <li key={s.id} className="relative flex items-center" style={{ height: ROW }}>
                  <span
                    aria-hidden
                    className={`absolute left-[11px] h-[1.5px] transition-[width,background-color] duration-300 motion-reduce:transition-none ${
                      read ? "w-[26px] bg-[#4a3f35]" : current ? "w-0" : "w-[14px] bg-[#d6d3cb]"
                    }`}
                  />
                  <button
                    type="button"
                    onClick={() => go(s.id)}
                    aria-current={current ? "true" : undefined}
                    className={`pointer-events-none ml-[46px] cursor-pointer group-hover/nav:pointer-events-auto group-focus-within/nav:pointer-events-auto whitespace-nowrap rounded-[6px] text-left font-body text-[17px] font-medium leading-none opacity-0 transition-[opacity,color] duration-200 group-hover/nav:opacity-100 group-focus-within/nav:opacity-100 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand motion-reduce:transition-none ${
                      read || current ? "text-[#2b2520]" : "text-[#6b7773] hover:text-[#2b2520]"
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
