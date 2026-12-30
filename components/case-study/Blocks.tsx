import Link from "next/link";
import type { Block } from "@/content/case-studies/types";
import RichText from "./RichText";
import Carousel from "./Carousel";
import Fit from "@/components/ui/Fit";
import ResponsiveCanvas from "./ResponsiveCanvas";
import BeforeAfter from "./BeforeAfter";
import { toCss } from "./textStyle";

// Zero-size marks at the top of a block: where the side navigation scrolls to and measures from.
const Anchors = ({ ids }: { ids?: string[] }) => (
  <>
    {ids?.map((id) => (
      <span key={id} id={`cs-${id}`} aria-hidden className="pointer-events-none absolute left-0 h-0 w-0" style={{ top: -56 }} />
    ))}
  </>
);

const hasSide = (b?: Block) => b?.kind === "canvas" && b.children.some((c) => c.type === "text" && c.x >= 720 && c.w <= 320);

// Some overviews are drawn as several short canvases with a text column down the right. Merging a run of them into one
// canvas (same positions, y stacked) lets the phone layout read the left column first and then the right.
function mergeRuns(blocks: Block[], anchors: Record<number, string[]>) {
  const out: { b: Block; ids?: string[]; key: number }[] = [];
  for (let i = 0; i < blocks.length; i++) {
    const b = blocks[i];
    if (hasSide(b) && hasSide(blocks[i + 1])) {
      let j = i;
      let top = 0;
      const children: Extract<Block, { kind: "canvas" }>["children"] = [];
      const ids: string[] = [];
      while (hasSide(blocks[j])) {
        const c = blocks[j] as Extract<Block, { kind: "canvas" }>;
        top += j === i ? 0 : c.gap;
        children.push(...c.children.map((k) => ({ ...k, y: k.y + top })));
        top += c.h;
        ids.push(...(anchors[j] ?? []));
        j++;
      }
      out.push({ b: { kind: "canvas", gap: (b as { gap: number }).gap, h: top, children }, ids, key: i });
      i = j - 1;
    } else out.push({ b, ids: anchors[i], key: i });
  }
  return out;
}

export default function Blocks({ blocks, anchors = {} }: { blocks: Block[]; anchors?: Record<number, string[]> }) {
  return (
    <>
      {mergeRuns(blocks, anchors).map(({ b, ids, key: i }) => {
        const mt = { marginTop: b.gap };
        const a = <Anchors ids={ids} />;
        switch (b.kind) {
          case "text": {
            const oneLine = b.h <= (b.style.lineHeight ?? b.style.fontSize * 1.2) * 1.5;
            const p = (
              <RichText
                html={b.html}
                style={b.style}
                extra={{ ["--ml" as string]: `${b.x}px`, ["--w" as string]: `min(${b.w}px, 100%)` }}
                className={`m-0 xl:w-[var(--w)] xl:ml-[var(--ml)] ${b.x > 40 ? "max-xl:text-center" : ""} ${oneLine ? "xl:whitespace-nowrap" : ""}`}
              />
            );
            return (
              <div key={i} className="relative" style={mt}>
                {a}
                {b.href ? <Link href={b.href}>{p}</Link> : p}
              </div>
            );
          }
          case "list": {
            const Tag = b.ordered ? "ol" : "ul";
            return (
              <Tag
                key={i}
                className={`relative m-0 p-0 max-lg:space-y-3 xl:w-[var(--w)] xl:ml-[var(--ml)] ${b.ordered ? "list-decimal" : "list-disc"}`}
                style={{ ...mt, ...toCss(b.style), ["--ml" as string]: `${b.x}px`, ["--w" as string]: `min(${b.w}px, 100%)`, paddingLeft: Math.max(b.indent ?? 0, 20), listStylePosition: "outside" }}
              >
                {ids && a}
                {b.items.map((h, j) => (
                  <li key={j} className="pl-0" dangerouslySetInnerHTML={{ __html: h }} />
                ))}
              </Tag>
            );
          }
          case "canvas":
            return (
              <div key={i} className="relative" style={mt}>
                {a}
                <ResponsiveCanvas id={b.id} h={b.h}>
                  {b.children}
                </ResponsiveCanvas>
              </div>
            );
          case "toggle":
            return (
              <div key={i} className="relative" style={mt}>
                {a}
                <BeforeAfter block={b} />
              </div>
            );
          case "carousel":
            return (
              <div key={i} className="relative" style={mt}>
                {a}
                <Fit w={b.slides[0].w} h={b.h}>
                  <Carousel slides={b.slides} pill={b.pill} />
                </Fit>
              </div>
            );
        }
      })}
    </>
  );
}
