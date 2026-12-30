import type { CSSProperties } from "react";
import type { TextStyle } from "@/content/case-studies/types";

const FAMILY: Record<TextStyle["font"], string> = {
  raleway: "var(--font-raleway), sans-serif",
  instrument: "var(--font-raleway), sans-serif",
  display: "var(--font-reckless), serif",
};

/** Snap a migrated text style onto the nearest Figma UI Kit style (UI Kit › Typography, node 634:122):
 *  [size, line height, letter spacing]. Weight, colour and italics stay as authored. */
function kit(s: TextStyle): [number, number | "normal", string] {
  const f = s.fontSize;
  // Image captions (navy Medium raleway): the site-wide caption style, Raleway/Caption 14/20.
  if (s.font === "raleway" && s.fontWeight === 500 && s.color === "rgb(57, 63, 94)" && f < 19) return [14, 20, "0"];
  if (s.font === "display") {
    if (f >= 80) return [120, 80, "-0.02em"]; //   Display/xl
    if (f >= 40) return [44, 48, "-0.01em"]; //    Display/l
    if (f >= 27) return [36, 44, "-0.02em"]; //    Display/m
    return [20, 28, "0"]; //                       Display/s
  }
  if (f >= 50) return [64, 72, "-0.02em"]; //      Metric
  if (f >= 30) return [36, 44, "-0.01em"]; //      Heading/H1
  if (f >= 22) return [28, 36, "-0.01em"]; //      Heading/H2
  if (f >= 19) return [20, "normal", "-0.01em"]; // Body/l
  if (f >= 17) return [18, 24, "-0.01em"]; //      Body/m
  if (f >= 15) return [16, 22, "-0.01em"]; //      Body/s
  return [14, 20, "-0.01em"]; //                   Body/xs
}

/** The larger styles follow the site's responsive sizes (--fs-* in app/globals.css): [size, line height on phones]. */
const FLUID: Record<string, [string, number]> = {
  "36/-0.02em": ["var(--fs-display-m)", 1.25],
  "36/-0.01em": ["var(--fs-h1)", 1.25],
  "28/-0.01em": ["var(--fs-h2)", 1.3],
  "20/-0.01em": ["var(--fs-body-l)", 1.3],
  "18/-0.01em": ["var(--fs-body-m)", 1.5],
};

export function toCss(s: TextStyle): CSSProperties {
  const [size, lh, ls] = kit(s);
  const fluid = FLUID[`${size}/${ls}`];
  const px = typeof lh === "number" ? `${lh}px` : lh;
  return {
    fontFamily: FAMILY[s.font],
    fontSize: fluid ? fluid[0] : size,
    fontWeight: s.fontWeight,
    color: s.color,
    // Big numbers sit at fixed positions inside cards, so they keep their authored line box.
    lineHeight: size === 64 && s.lineHeight ? `${s.lineHeight}px` : fluid && lh !== "normal" ? `min(${px}, ${fluid[1]}em)` : px,
    textAlign: s.textAlign,
    letterSpacing: ls,
    textTransform: s.textTransform as CSSProperties["textTransform"],
    fontStyle: s.fontStyle,
  };
}
