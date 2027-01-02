"use client";

import Image from "next/image";
import { useState, type ReactNode } from "react";
import { heroTestimonialOrder, testimonials } from "@/content/home";

type Testimonial = (typeof testimonials)[number];

const people = heroTestimonialOrder
  .map((name) => testimonials.find((t) => t.name === name))
  .filter((t): t is Testimonial & { avatar: string } => !!t && "avatar" in t);

const fade = (on: boolean) =>
  `transition-[opacity,transform] duration-300 ease-out ${on ? "translate-y-0 opacity-100" : "translate-y-[4px] opacity-0"}`;

/**
 * Hero info lines with the testimonial avatars under them. At rest: the info lines and a row of overlapping avatars.
 * Hovering (or focusing / tapping) an avatar lifts it, fades the others, shows that person's quote on top of the info
 * lines (which fade out underneath) and their name and role beside the row. All text is Raleway (`font-body`).
 * Sizes follow the Figma hover frame (HeroSection 600:839): quote 14/24 gray with the key phrases bold, name 12 bold,
 * role 10 regular.
 */
export default function HeroTestimonials({ children }: { children: ReactNode }) {
  const [active, setActive] = useState<number | null>(null);
  const shown = active === null ? null : people[active];

  return (
    <div className="flex flex-col font-body" onMouseLeave={() => setActive(null)}>
      <div className="relative max-md:flex max-md:min-h-[150px] max-md:flex-col max-md:justify-end">
        <div className={`transition-opacity duration-300 ${shown ? "opacity-0" : "opacity-100"}`} aria-hidden={!!shown}>
          {children}
        </div>

        {people.map((t, i) => (
          <blockquote
            key={t.name}
            id={`hero-quote-${i}`}
            role="tooltip"
            className={`pointer-events-none absolute bottom-0 left-0 w-[min(100%,353px)] text-[14px] leading-[20px] tracking-[-0.01em] text-[color:var(--gray)] md:w-[calc(353_*_var(--u))] md:text-[calc(14.93_*_var(--u))] md:leading-[calc(21.33_*_var(--u))] ${fade(active === i)}`}
          >
            <Image
              src="/icons/icon-quote.svg"
              alt=""
              width={24}
              height={24}
              className="ht-page-icon mb-1 h-[22px] w-[22px] md:absolute md:-left-[calc(34_*_var(--u))] md:top-[calc(-2_*_var(--u))] md:mb-0 md:h-[calc(28_*_var(--u))] md:w-[calc(28_*_var(--u))]"
            />
            {t.quote.map((q, k) => {
              // The quote icon stands in for the opening and closing quote marks some quotes carry in the copy.
              const text = (typeof q === "string" ? q : q[0]).replace(/^“/, "").replace(/”$/, "");
              return typeof q === "string" ? <span key={k}>{text}</span> : <strong key={k} className="font-bold">{text}</strong>;
            })}
          </blockquote>
        ))}
      </div>

      <div className="relative mt-4 flex items-center md:mt-[calc(16_*_var(--u))]">
        <ul className="flex items-center pl-[2px]" aria-label="Testimonials">
          {people.map((t, i) => (
            <li key={t.name} className={i > 0 ? "-ml-[8px] md:-ml-[calc(8_*_var(--u))]" : ""} style={{ zIndex: active === i ? 10 : i + 1 }}>
              <button
                type="button"
                aria-label={`Testimonial from ${t.name}, ${t.role}`}
                aria-describedby={`hero-quote-${i}`}
                aria-pressed={active === i}
                onPointerEnter={(e) => e.pointerType === "mouse" && setActive(i)}
                onFocus={() => setActive(i)}
                onBlur={() => setActive(null)}
                onClick={() => setActive(i)}
                className={`relative block rounded-full border-[1.5px] border-white transition-[transform,opacity,box-shadow,filter] duration-300 ease-out focus:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--color-brand,#0a6fd1)] ${
                  active === i
                    ? "-translate-y-[2px] scale-110 opacity-100 shadow-[0_4px_10px_rgba(0,0,0,0.22)]"
                    : active === null
                      ? "opacity-100 shadow-[0_2px_5px_rgba(0,0,0,0.15)]"
                      : "opacity-35 shadow-none saturate-50"
                }`}
              >
                <Image
                  src={t.avatar}
                  alt=""
                  width={80}
                  height={80}
                  className="h-[26px] w-[26px] rounded-full object-cover md:h-[calc(26_*_var(--u))] md:w-[calc(26_*_var(--u))]"
                />
              </button>
            </li>
          ))}
        </ul>

        <div className="relative ml-[10px] md:ml-[calc(10_*_var(--u))]" aria-hidden>
          {people.map((t, i) => (
            <div key={t.name} className="ht-testimonial-name pointer-events-none absolute left-0 top-1/2 -translate-y-1/2 whitespace-nowrap text-black">
              <p className={fade(active === i)}>
                <span className="block text-[14px] font-semibold leading-[20px] tracking-[-0.01em] md:text-[calc(14.93_*_var(--u))] md:leading-[calc(21.33_*_var(--u))]">{t.name}</span>
                <span className="block text-[14px] leading-[20px] tracking-[-0.01em] md:text-[calc(14.93_*_var(--u))] md:leading-[calc(21.33_*_var(--u))]">{t.role}</span>
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
