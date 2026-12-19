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

export function toCss(s: TextStyle): CSSProperties {
  const [size, lh, ls] = kit(s);
  return {
    fontFamily: FAMILY[s.font],
    fontSize: size,
    fontWeight: s.fontWeight,
    color: s.color,
    // Big numbers sit at fixed positions inside cards, so they keep their authored line box.
    lineHeight: size === 64 && s.lineHeight ? `${s.lineHeight}px` : lh === "normal" ? lh : `${lh}px`,
    textAlign: s.textAlign,
    letterSpacing: ls,
    textTransform: s.textTransform as CSSProperties["textTransform"],
    fontStyle: s.fontStyle,
  };
}
