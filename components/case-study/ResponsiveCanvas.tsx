"use client";

import Image from "next/image";
import { useLayoutEffect, useRef, useState } from "react";
import type { CanvasChild } from "@/content/case-studies/types";
import Fit from "@/components/ui/Fit";
import RichText from "./RichText";
import ClipVideo from "./VideoControls";
import { Child } from "./CanvasChildView";

type Box = Extract<CanvasChild, { type: "box" }>;

const NARROW = 720; // below this width a canvas is re-flowed into a single column instead of scaled down
const inside = (c: CanvasChild, b: Box) => c.x >= b.x - 2 && c.y >= b.y - 2 && c.x + c.w <= b.x + b.w + 2 && c.y + c.h <= b.y + b.h + 2;

// Pixel canvases keep their layout while there's room; on a phone their pieces stack in reading order so type stays readable.
export default function ResponsiveCanvas({ id, h, children, className = "", style }: { id?: string; h: number; children: CanvasChild[]; className?: string; style?: React.CSSProperties }) {
  const ref = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(1008);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const measure = () => setWidth(el.clientWidth || 1008);
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  return (
    <div ref={ref} id={id} className={`relative w-full ${className}`} style={style}>
      {width >= NARROW ? (
        <Fit w={1008} h={h}>
          {children.map((c, j) => (
            <Child key={j} c={c} />
          ))}
        </Fit>
      ) : (
        <Reflow items={children} width={width} />
      )}
    </div>
  );
}

// A wide group that holds text is just a section of the canvas: lift its children out so they can re-flow too.
const hasText = (c: CanvasChild): boolean => c.type === "text" || (c.type === "group" && c.children.some(hasText));

function flatten(items: CanvasChild[], dx = 0, dy = 0): CanvasChild[] {
  return items.flatMap((c) => {
    const moved = { ...c, x: c.x + dx, y: c.y + dy } as CanvasChild;
    if (c.type === "group" && c.w >= 300 && hasText(c)) return flatten(c.children, moved.x, moved.y);
    return [moved];
  });
}

function Reflow({ items: raw, width }: { items: CanvasChild[]; width: number }) {
  const items = flatten(raw);
  // Filled boxes become cards holding whatever sits inside them; unfilled ones are decoration and are dropped.
  const cards = items.filter((c): c is Box => c.type === "box" && !!(c.bg || c.gradient));
  const used = new Set<CanvasChild>();
  const owned = new Map<Box, CanvasChild[]>();
  cards.forEach((b) => {
    const kids = items.filter((c) => c !== b && c.type !== "box" && inside(c, b));
    kids.forEach((k) => used.add(k));
    owned.set(b, kids);
  });
  const visible = items.filter((c) => (c.type !== "box" || cards.includes(c)) && !used.has(c));
  // A narrow text column on the right (role, team, timeline) reads after the main column, not interleaved with it.
  const side = visible.filter((c) => c.type === "text" && c.x >= 720);
  const byPos = (a: CanvasChild, b: CanvasChild) => a.y - b.y || a.x - b.x;
  const flow = side.length ? [...visible.filter((c) => !side.includes(c)).sort(byPos), ...side.sort(byPos)] : visible.sort(byPos);
  const body = (kids: CanvasChild[]) => kids.sort((a, b) => a.y - b.y || a.x - b.x).map((c, i) => <Piece key={i} c={c} width={width} />);
  let prev = 0;
  return (
    <div className="flex flex-col">
      {flow.map((c, i) => {
        const gap = i === 0 || c.y < prev - 4 ? (i === 0 ? 0 : 12) : Math.min(36, Math.max(10, c.y - prev));
        prev = c.y + c.h;
        return (
          <div key={i} style={{ marginTop: gap }}>
            {c.type === "box" ? (
              (() => {
                const Tag = c.href ? "a" : "div";
                return (
                  <Tag
                    {...(c.href ? { href: c.href } : {})}
                    className="flex flex-col items-center gap-2 px-4 py-6 text-center"
                    style={
                      c.bg === "rgb(248, 248, 248)" && !c.gradient
                        ? // Grey cards match the case studies' one grey surface (#f8f8f8, 1px black/10 border, 8px corners).
                          { background: "#f8f8f8", borderRadius: 8, border: "1px solid rgb(0 0 0 / 0.1)" }
                        : { background: c.gradient ?? c.bg ?? undefined, borderRadius: c.radius, border: c.border ?? undefined }
                    }
                  >
                    {body(owned.get(c) ?? [])}
                  </Tag>
                );
              })()
            ) : (
              <Piece c={c} width={width} />
            )}
          </div>
        );
      })}
    </div>
  );
}

function Piece({ c, width }: { c: CanvasChild; width: number }) {
  switch (c.type) {
    case "text": {
      const s = c.style;
      const size = s.fontSize > 56 ? s.fontSize * 0.6 : s.fontSize > 28 ? s.fontSize * 0.8 : s.fontSize;
      const ratio = size / s.fontSize;
      return <RichText as={c.tag} html={c.html} style={{ ...s, fontSize: size, lineHeight: Math.max((s.lineHeight ?? 0) * ratio, size * 1.2) }} className="m-0" extra={{ width: "100%" }} />;
    }
    case "img": {
      const small = c.w < 120;
      return (
        <div className="mx-auto" style={{ width: small ? c.w : "100%", maxWidth: c.w }}>
          <Image src={c.src} alt={c.alt} width={c.w} height={c.h} sizes={`${Math.min(c.w, width)}px`} className="h-auto w-full max-w-none" style={{ borderRadius: c.radius, objectFit: c.fit as "cover" }} />
        </div>
      );
    }
    case "video":
      // Not scaled with the canvas, so its pause and expand buttons stay full size under a thumb.
      if (c.ready)
        return (
          <div className="w-full" style={{ aspectRatio: `${c.w}/${c.h}` }}>
            <ClipVideo small src={c.src} className="h-full w-full overflow-hidden" />
          </div>
        );
    // falls through
    case "group":
    case "component":
      return (
        <Fit w={c.w} h={c.h}>
          <Child c={{ ...c, x: 0, y: 0 }} />
        </Fit>
      );
    case "box":
      return null;
  }
}
