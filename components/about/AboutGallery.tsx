"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import Image from "next/image";
import { galleryPath, type Photo } from "./gallery-data";

export default function AboutGallery({ photos }: { photos: Photo[] }) {
  const [hovered, setHovered] = useState<string | null>(null);
  const [focused, setFocused] = useState<string | null>(null);
  const [selected, setSelected] = useState<string | null>(null);
  const hoverTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const cancelHoverTimer = () => {
    if (hoverTimer.current !== null) clearTimeout(hoverTimer.current);
    hoverTimer.current = null;
  };
  useEffect(() => () => {
    if (hoverTimer.current !== null) clearTimeout(hoverTimer.current);
  }, []);
  const active = hovered ?? focused ?? selected;
  const story = photos.find((photo) => photo.n === active)?.story;

  return (
    <section className="about-gallery" aria-label="What makes me, me" onKeyDown={(event) => {
      if (event.key === "Escape") { cancelHoverTimer(); setHovered(null); setFocused(null); setSelected(null); }
    }}>
      <div className="about-gallery-caption type-body-xs" id="about-gallery-story" data-story={Boolean(story)} aria-live="polite" aria-atomic="true">
        <p key={active ?? "default"} className="about-gallery-story-copy">
          {Array.isArray(story)
            ? story.map((part, index) => <span key={index} className={part.blue ? "about-story-accent" : "about-story-neutral"} style={{ fontStyle: part.italic ? "italic" : undefined }}>{part.text}</span>)
            : story ?? <>👀 Sneak Peek into <span>what makes me, me!</span></>}
        </p>
      </div>
      <div className="about-gallery-grid" data-active={active !== null}>
        {photos.map((photo) => {
          const isActive = active === photo.n;
          return (
            <figure key={photo.n} data-photo={photo.n} data-hover-frame={Boolean(photo.hoverFrame)} className={`about-gallery-photo ${photo.right ? "about-gallery-right" : ""} ${isActive ? "is-active" : ""}`}
              style={{ "--photo-x": (photo.x - 80) / 1280 * 100 + "%", "--photo-y": (photo.y - 663) / 1280 * 100 + "cqw", "--photo-w": photo.w / 1280 * 100 + "%", "--photo-ratio": `${photo.w} / ${photo.h}` } as CSSProperties}>
              <figcaption className="type-body-xs">{`{ ${photo.n} }`}</figcaption>
              <div className="about-gallery-artwork">
                {photo.decorations?.map((item) => (
                  <div key={item.src} aria-hidden="true" className="about-gallery-extra" style={{ left: item.x / photo.w * 100 + "%", top: item.y / photo.h * 100 + "%", width: item.w / photo.w * 100 + "%", aspectRatio: `${item.w} / ${item.h}`, "--extra-rotation": `${item.rotate ?? 0}deg`, zIndex: item.layer ?? 1 } as CSSProperties}>
                    <div className="about-photo-crop" style={item.crop}>
                      <Image src={item.src} fill alt="" sizes="340px" unoptimized={item.src.endsWith("design-sticker.png") || item.src.endsWith("graduate-sticker.png")} style={{ objectFit: item.crop ? "fill" : (item.fit ?? "cover") }} />
                    </div>
                  </div>
                ))}
                {photo.hoverFrame && <div aria-hidden="true" className="about-gallery-hover-primary" style={{
                  left: photo.hoverFrame.x / photo.w * 100 + "%", top: photo.hoverFrame.y / photo.h * 100 + "%",
                  width: photo.hoverFrame.w / photo.w * 100 + "%", aspectRatio: `${photo.hoverFrame.w} / ${photo.hoverFrame.h}`,
                  transform: `rotate(${photo.hoverFrame.rotate ?? 0}deg)`
                }}>
                  <Image src={photo.hoverFrame.src ?? `${galleryPath}/${photo.file}`} fill alt="" sizes="190px" style={{ objectFit: "cover" }} />
                </div>}
                <button type="button" className="about-gallery-image" aria-label={photo.alt + ": read story"} aria-controls="about-gallery-story" aria-pressed={isActive}
                  onPointerEnter={(e) => { if (e.pointerType === "mouse" || e.pointerType === "pen") { cancelHoverTimer(); hoverTimer.current = setTimeout(() => { setSelected(null); setHovered(photo.n); hoverTimer.current = null; }, 160); } }}
                  onPointerLeave={() => { cancelHoverTimer(); hoverTimer.current = setTimeout(() => { setHovered(null); hoverTimer.current = null; }, 100); }}
                  onFocus={(e) => { if (e.currentTarget.matches(":focus-visible")) setFocused(photo.n); }}
                  onBlur={() => setFocused((old) => old === photo.n ? null : old)}
                  onClick={(event) => { if (event.detail === 0) { setFocused(null); setSelected((old) => old === photo.n ? null : photo.n); } else if (!window.matchMedia("(hover: hover)").matches || (event.nativeEvent instanceof PointerEvent && event.nativeEvent.pointerType === "touch")) { setSelected((old) => old === photo.n ? null : photo.n); } }}>
                  <div className="about-photo-crop" style={photo.crop}>
                    <Image src={`${galleryPath}/${photo.file}`} alt={photo.alt} fill sizes="(max-width: 599px) 44vw, (max-width: 1440px) 14vw, 190px" style={{ objectFit: photo.crop ? "fill" : "cover" }} />
                  </div>
                </button>
              </div>
            </figure>
          );
        })}
      </div>
    </section>
  );
}
