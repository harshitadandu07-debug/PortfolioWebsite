"use client";

import Image from "next/image";
import { useState, type ReactNode } from "react";
import { heroTestimonialOrder, testimonials } from "@/content/home";

type Testimonial = (typeof testimonials)[number];

const people = heroTestimonialOrder
  .map((name) => testimonials.find((t) => t.name === name))
  .filter((t): t is Testimonial & { avatar: string } => !!t && "avatar" in t);

// The quote, as plain text: the emphasis marks from the old cards are dropped so it reads like a pulled quote.
const quoteText = (t: Testimonial) => t.quote.map((q) => (typeof q === "string" ? q : q[0])).join("");

/**
 * Hero info lines with the testimonial avatars under them. At rest: the info lines and a row of overlapping avatars.
 * Hovering (or focusing / tapping) an avatar lifts it, fades the others, and shows that person's quote, name and role
 * on top of the info lines, which fade out underneath. All text is Raleway (`font-body`).
 */
export default function HeroTestimonials({ children }: { children: ReactNode }) {
  const [active, setActive] = useState<number | null>(null);
  const shown = active === null ? null : people[active];

  return (
    <div className="flex flex-col" onMouseLeave={() => setActive(null)}>
      <div className="relative max-md:flex max-md:min-h-[190px] max-md:flex-col max-md:justify-end">
        <div className={`transition-opacity duration-300 ${shown ? "opacity-0" : "opacity-100"}`} aria-hidden={!!shown}>
          {children}
        </div>

        {people.map((t, i) => (
          <figure
            key={t.name}
            id={`hero-quote-${i}`}
            role="tooltip"
            className={`pointer-events-none absolute bottom-0 left-0 w-[min(100%,380px)] font-body transition-[opacity,transform] duration-300 ease-out md:w-[calc(400_*_var(--u))] ${
              active === i ? "translate-y-0 opacity-100" : "translate-y-[6px] opacity-0"
            }`}
          >
            <blockquote className="text-[14px] font-normal leading-[1.5] text-[color:var(--foreground,#1a1a1a)] md:text-[calc(16_*_var(--u))]">
              {quoteText(t)}
            </blockquote>
            <figcaption className="mt-3 flex items-center gap-2 md:mt-[calc(12_*_var(--u))] md:gap-[calc(8_*_var(--u))]">
              <Image
                src={t.avatar}
                alt=""
                width={80}
                height={80}
                className="h-[26px] w-[26px] rounded-full object-cover shadow-[0_1px_4px_rgba(0,0,0,0.18)] md:h-[calc(28_*_var(--u))] md:w-[calc(28_*_var(--u))]"
              />
              <span className="flex flex-col">
                <span className="text-[13px] font-medium leading-[1.3] md:text-[calc(14_*_var(--u))]">{t.name}</span>
                <span className="text-[12px] leading-[1.3] text-[color:var(--gray)] md:text-[calc(13_*_var(--u))]">{t.role}</span>
              </span>
            </figcaption>
          </figure>
        ))}
      </div>

      <ul className="mt-3 flex items-center pl-[2px] md:mt-[calc(13_*_var(--u))]" aria-label="Testimonials">
        {people.map((t, i) => (
          <li key={t.name} className={i > 0 ? "-ml-[9px] md:-ml-[calc(10_*_var(--u))]" : ""} style={{ zIndex: active === i ? 10 : people.length - i }}>
            <button
              type="button"
              aria-label={`Testimonial from ${t.name}`}
              aria-describedby={`hero-quote-${i}`}
              aria-pressed={active === i}
              onPointerEnter={(e) => e.pointerType === "mouse" && setActive(i)}
              onFocus={() => setActive(i)}
              onBlur={() => setActive(null)}
              onClick={() => setActive(i)}
              className={`relative block rounded-full border-[1.5px] border-white transition-[transform,opacity,box-shadow,filter] duration-300 ease-out focus:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--color-brand,#0a6fd1)] ${
                active === i
                  ? "-translate-y-[2px] scale-110 opacity-100 shadow-[0_4px_10px_rgba(0,0,0,0.2)]"
                  : active === null
                    ? "opacity-100 shadow-[0_1px_3px_rgba(0,0,0,0.15)]"
                    : "opacity-45 shadow-[0_2px_6px_rgba(0,0,0,0.1)] saturate-50"
              }`}
            >
              <Image
                src={t.avatar}
                alt=""
                width={80}
                height={80}
                className="h-[24px] w-[24px] rounded-full object-cover md:h-[calc(25_*_var(--u))] md:w-[calc(25_*_var(--u))]"
              />
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
