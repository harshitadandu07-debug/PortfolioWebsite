import Image from "next/image";
import { hero } from "@/content/home";
import "./hero-experience.css";

const experienceRows = [
  { icon: "laptop", text: hero.experience },
  { icon: "pencil", text: hero.prev },
  { icon: "grad", text: hero.school },
];

// Original Figma image fills, cropped by the original frame geometry.
const cards = [
  { name: "Woven by Toyota", className: "woven" },
  { name: "Pratt Institute", className: "pratt" },
  { name: "HPE", className: "hpe" },
  { name: "Discovery Education", className: "discovery" },
];

export default function HeroExperience() {
  return (
    <div className="hero-experience" tabIndex={0} aria-label="Professional experience and education">
      <div className="hero-experience-cards" aria-hidden="true">
        <span className="hero-experience-note font-hand">so much experience :D</span>
        {cards.map((card) => {
          const asset = `/images/home/experience/${card.className}.png`;
          return (
            <span key={card.name} className={`hero-experience-card hero-experience-card--${card.className}`}>
              <span className="hero-experience-art">
                {/* The Figma source fill is cropped by the original frame geometry. */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={asset} alt="" />
              </span>
            </span>
          );
        })}
      </div>
      <div className="hero-experience-rows flex flex-col gap-[10px] text-[16px] leading-[22px] tracking-[-0.01em] md:gap-[calc(13_*_var(--u))] md:text-[calc(17.07_*_var(--u))] md:leading-[calc(23.47_*_var(--u))]">
        {experienceRows.map(({ icon, text }) => (
          <div key={icon} className="flex items-center gap-[4px] font-body text-[color:var(--gray)] md:gap-[calc(4_*_var(--u))]">
            <Image src={`/icons/icon-${icon}.svg`} alt="" width={24} height={24} className="ht-page-icon hero-experience-icon h-[16px] w-[16px] shrink-0 md:h-[calc(16_*_var(--u))] md:w-[calc(16_*_var(--u))]" />
            <span className="hero-experience-text">{text}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
