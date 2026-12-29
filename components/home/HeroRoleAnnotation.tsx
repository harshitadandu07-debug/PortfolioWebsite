"use client";

import { useEffect, useState, type CSSProperties, type ReactNode } from "react";
import "./hero-role-annotation.css";

const role = "Product Designer & Engineer";
const arrowSrc = "/icons/hero-role-arrow.svg";

type Phase = "visible" | "evaporating" | "hidden";

// Each shard contains a tiny clipped section of the original artwork, so the
// dissolve starts with the lettering and arrow rather than unrelated confetti.
export function Shards({ columns, rows, children, round = false }: { columns: number; rows: number; children: ReactNode; round?: boolean }) {
  return Array.from({ length: columns * rows }, (_, index) => {
    const column = index % columns;
    const row = Math.floor(index / columns);
    const noise = Math.sin((index + 1) * 78.233) * 43758.5453;
    const jitter = noise - Math.floor(noise);
    const other = Math.sin((index + 1) * 42.357) * 21736.146;
    const offset = other - Math.floor(other);
    const x = (column + .5 + (round ? (jitter - .5) * .7 : 0)) * 100 / columns;
    const y = (row + .5 + (round ? (offset - .5) * .7 : 0)) * 100 / rows;
    const style = {
      clipPath: round
        ? `circle(${1.5 + jitter * 1.7}px at ${x}% ${y}%)`
        : `inset(${row * 100 / rows}% ${100 - (column + 1) * 100 / columns}% ${100 - (row + 1) * 100 / rows}% ${column * 100 / columns}%)`,
      transformOrigin: `${x}% ${y}%`,
      "--drift-x": `${(jitter - .5) * 65 + (x - 50) * .25}px`,
      "--drift-y": `${-22 - jitter * 42}px`,
      "--spin": `${(jitter - .5) * 40}deg`,
      "--shard-delay": `${(1 - x / 100) * 90 + jitter * 55}ms`,
      "--shard-duration": `${650 + jitter * 170}ms`,
    } as CSSProperties;
    return <span className="hero-role-shard" aria-hidden="true" key={index} style={style}>{children}</span>;
  });
}

function ArrowImage() {
  // Original Figma vector, rotated as in the source frame.
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={arrowSrc} alt="" />;
}

type AnnotationProps = {
  text?: string;
  variant?: "home" | "about" | "polaroid";
  originY?: number;
};

export default function HeroRoleAnnotation({ text = role, variant = "home", originY = 0 }: AnnotationProps = {}) {
  const Tag = variant === "about" ? "figcaption" : "div";
  const [phase, setPhase] = useState<Phase>("visible");

  useEffect(() => {
    let currentPhase: Phase = "visible";
    let revealedAt = performance.now();
    let finishTimer: number | undefined;

    const changePhase = (next: Phase) => {
      currentPhase = next;
      setPhase(next);
    };

    const syncWithScroll = () => {
      if (Math.abs(window.scrollY - originY) <= 2) {
        if (currentPhase !== "visible") {
          window.clearTimeout(finishTimer);
          revealedAt = performance.now();
          changePhase("visible");
        }
        return;
      }
      if (currentPhase !== "visible") return;

      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || (variant !== "polaroid" && performance.now() - revealedAt < 1700)) {
        changePhase("hidden");
        return;
      }
      changePhase("evaporating");
      finishTimer = window.setTimeout(() => changePhase("hidden"), 1000);
    };

    window.addEventListener("scroll", syncWithScroll, { passive: true });
    window.addEventListener("pageshow", syncWithScroll);
    const frame = requestAnimationFrame(syncWithScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(finishTimer);
      window.removeEventListener("scroll", syncWithScroll);
      window.removeEventListener("pageshow", syncWithScroll);
    };
  }, [originY, variant]);

  return (
    <Tag className={`hero-role-annotation hero-role-annotation--${variant} font-hand`} data-phase={phase} aria-hidden={phase !== "visible" || undefined}>
      <span className="hero-role-text">{text}</span>
      <span className="hero-role-arrow" aria-hidden="true"><ArrowImage /></span>
      {phase === "evaporating" && (
        <>
          <span className="hero-role-dust hero-role-dust--text" aria-hidden="true">
            <Shards columns={24} rows={5}>{text}</Shards>
          </span>
          <span className="hero-role-arrow hero-role-dust" aria-hidden="true">
            <Shards columns={12} rows={12}><ArrowImage /></Shards>
          </span>
        </>
      )}
    </Tag>
  );
}
