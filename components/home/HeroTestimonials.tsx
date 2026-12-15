"use client";

import Image from "next/image";
import { useState, type ReactNode } from "react";
import { heroAvatarsWithoutQuote, heroTestimonialOrder, testimonials } from "@/content/home";

type Testimonial = (typeof testimonials)[number];

const people = heroTestimonialOrder
  .map((name) => testimonials.find((t) => t.name === name))
  .filter((t): t is Testimonial & { avatar: string } => !!t && "avatar" in t);

const fade = (on: boolean) =>
  `transition-[opacity,transform] duration-300 ease-out ${on ? "translate-y-0 opacity-100" : "translate-y-[4px] opacity-0"}`;

const k = (px: number) => `calc(${px} * var(--k))`;
const avatar =
  "relative block rounded-full border-[1.5px] border-white bg-white transition-[transform,opacity,box-shadow,filter] duration-300 ease-out";
const face = "h-[calc(24_*_var(--k))] w-[calc(24_*_var(--k))] rounded-full object-cover";
// Rest: all crisp. While one is hovered: it lifts (inline transform), the others blur.
const state = (active: number | null, i: number) =>
  active === null
    ? "shadow-[0_2px_5px_rgba(0,0,0,0.15)]"
    : active === i
      ? "shadow-[0_4px_10px_rgba(0,0,0,0.22)]"
      : "blur-[2px] opacity-70 shadow-none";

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
            className={`pointer-events-none absolute left-0 w-[min(100%,353px)] max-md:bottom-0 md:top-[calc(-7_*_var(--u))] text-[14px] leading-[24px] text-[color:var(--gray)] md:w-[calc(353_*_var(--u))] md:text-[calc(14_*_var(--u))] md:leading-[calc(24_*_var(--u))] ${fade(active === i)}`}
          >
            {t.quote.map((q, k) => (typeof q === "string" ? <span key={k}>{q}</span> : <strong key={k} className="font-bold">{q[0]}</strong>))}
          </blockquote>
        ))}
      </div>

      {/* Avatar row, per the Figma hover frame (600:870): the hovered face lifts and tilts, the rest blur, and the
          name + role sit just right of the hovered face, over the blurred ones. `--k` is one Figma pixel. */}
      <div className="relative mt-4 [--k:1.1px] md:mt-[calc(16_*_var(--u))] md:[--k:var(--u)]">
        <ul className="flex items-center" aria-label="Testimonials">
          {people.map((t, i) => (
            <li key={t.name} className="relative" style={{ zIndex: active === i ? 10 : people.length - i, marginLeft: i ? k(-8.6) : 0 }}>
              <button
                type="button"
                aria-label={`Testimonial from ${t.name}, ${t.role}`}
                aria-describedby={`hero-quote-${i}`}
                aria-pressed={active === i}
                onPointerEnter={(e) => e.pointerType === "mouse" && setActive(i)}
                onFocus={() => setActive(i)}
                onBlur={() => setActive(null)}
                onClick={() => setActive(i)}
                className={`${avatar} focus:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--color-brand,#0a6fd1)] ${state(active, i)}`}
                style={active === i ? { transform: `translateY(${k(-6)}) rotate(-15deg) scale(1.15)` } : undefined}
              >
                <Image src={t.avatar} alt="" width={80} height={80} className={face} />
              </button>
            </li>
          ))}
          {heroAvatarsWithoutQuote.map((src) => (
            <li key={src} className="relative" style={{ zIndex: 0, marginLeft: k(-8.6) }} aria-hidden>
              <span className={`${avatar} ${state(active, -1)}`}>
                <Image src={src} alt="" width={80} height={80} className={face} />
              </span>
            </li>
          ))}
        </ul>

        {people.map((t, i) => (
          <div
            key={t.name}
            aria-hidden
            className="pointer-events-none absolute top-1/2 z-20 -translate-y-1/2 whitespace-nowrap text-black"
            style={{ left: k(i * 15.4 + 30) }}
          >
            <p className={fade(active === i)}>
              <span className="block font-bold" style={{ fontSize: k(12), lineHeight: k(16) }}>{t.name}</span>
              <span className="block" style={{ fontSize: k(10), lineHeight: k(14) }}>{t.role}</span>
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
