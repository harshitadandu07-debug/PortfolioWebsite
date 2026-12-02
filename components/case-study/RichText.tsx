import type { CSSProperties } from "react";
import type { TextStyle } from "@/content/case-studies/types";
import { toCss } from "./textStyle";

// `html` comes from our own generated content files (inline strong/em/span/a only), never user input.
export default function RichText({
  html,
  style,
  className,
  extra,
  as: Tag = "p",
}: {
  html: string;
  style: TextStyle;
  className?: string;
  extra?: CSSProperties;
  as?: "p" | "h1" | "h2" | "h3";
}) {
  return <Tag className={className} style={{ ...toCss(style), ...extra }} dangerouslySetInnerHTML={{ __html: html }} />;
}
