import Link from "next/link";
import type { GardenCard as Card } from "@/content/home";

// A Garden piece shown under a homepage filter: its looping clip on a soft panel, with the same title and tag lines
// as a ProjectCard. Wide cards fill the clip edge to edge across the whole row (also used for a project's film).
export default function GardenCard({ card, wide = false, disabled = false }: { card: Card; wide?: boolean; disabled?: boolean }) {
  const external = card.href.startsWith("http");
  const { video } = card;
  const portrait = video.h > video.w;
  const cls = `group mx-auto block w-full ${wide ? "md:col-span-2 md:max-w-[960px]" : "max-w-[456px]"}`;
  const inner = (
    <>
      <div
        className={`relative flex w-full items-center justify-center overflow-hidden rounded-[8px] bg-[#efece3] ${wide ? "aspect-video" : "aspect-[456/433]"}`}
      >
        <video
          src={video.src}
          poster={video.poster}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          aria-label={video.alt}
          className={
            wide
              ? "absolute inset-0 h-full w-full object-cover"
              : portrait
                ? "h-[86%] w-auto rounded-[12px] shadow-[0_8px_30px_rgba(0,0,0,0.18)] transition-transform duration-500 group-hover:-translate-y-2"
                : "w-[86%] rounded-[8px] shadow-[0_8px_30px_rgba(0,0,0,0.18)] transition-transform duration-500 group-hover:-translate-y-2"
          }
        />
      </div>
      {card.chipOnly ? (
        <ul className="mt-4 flex flex-wrap gap-2">
          {card.tags.map((t) => (
            <li key={t} className="rounded-[14px] border border-muted/60 px-4 py-[5px] font-body text-[14px] leading-[16.8px] tracking-[0.28px] text-muted">
              {t}
            </li>
          ))}
        </ul>
      ) : (
        <>
          <p className="mt-4 font-body text-[18px] font-semibold leading-[1.3] md:mt-[24px] md:text-[20px] md:leading-[24px]">
            {card.title}
            {external && <span className="sr-only"> (opens in a new tab)</span>}
          </p>
          <p className="mt-3 font-body text-[15px] leading-[1.4] text-muted md:mt-[24px] md:text-[18px] md:leading-[21.6px]">
            {card.tags.map((t, i) => (
              <span key={t}>
                {i > 0 && <strong className="whitespace-pre font-bold">{" • "}</strong>}
                {t}
              </span>
            ))}
          </p>
        </>
      )}
    </>
  );
  // A disabled card (a "coming soon" case study) or a chip-only piece renders the same layout without the link.
  if (disabled || card.chipOnly) return <div className={cls}>{inner}</div>;
  return (
    <Link href={card.href} target={external ? "_blank" : undefined} rel={external ? "noopener noreferrer" : undefined} className={cls}>
      {inner}
    </Link>
  );
}
