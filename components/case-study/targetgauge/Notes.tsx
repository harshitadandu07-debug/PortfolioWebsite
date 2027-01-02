import type { ReactNode } from "react";

// Annotations for the Target Gauge figures. Harshita's Figma comments: notes are small, regular weight and grey (12/18) so the screens lead, and
// the key words of a Before note get the same highlighter stroke as the After notes, in red.

const MARK = {
  good: "[background:linear-gradient(transparent_58%,#c9efb2_58%,#c9efb2_92%,transparent_92%)]",
  bad: "[background:linear-gradient(transparent_58%,#f3bcb5_58%,#f3bcb5_92%,transparent_92%)]",
} as const;

export function Note({ mark, children, tone = "good", align = "left", x, y, w }: { mark: string; children?: ReactNode; tone?: keyof typeof MARK; align?: "left" | "right" | "center"; x: number; y: number; w: number }) {
  return (
    <p className="absolute text-pretty font-body text-[12px] font-normal leading-[18px] text-[#5f5f5f]" style={{ left: x, top: y, width: w, textAlign: align }}>
      <b className={`font-bold text-[#1e1e1e] [box-decoration-break:clone] ${MARK[tone]}`}>{mark}</b>
      {children && <> {children}</>}
    </p>
  );
}

/** Why an iteration was set aside: the same pale red card as the problem notes on the other case studies. */
export function Verdict({ children, y, w }: { children: ReactNode; y: number; w: number }) {
  return (
    <p className="absolute left-1/2 -translate-x-1/2 rounded-[12px] bg-[#f8ddd8] px-4 py-3 text-center font-body text-[14px] leading-[20px] text-[#6e211b]" style={{ top: y, width: w }}>
      {children}
    </p>
  );
}

/** Thin elbow lines from a detail on the screen (dot) to its note. */
export function Leaders({ w, h, lines }: { w: number; h: number; lines: { dot: [number, number]; d: string }[] }) {
  return (
    <svg aria-hidden className="pointer-events-none absolute inset-0" width={w} height={h} fill="none" stroke="#8a8a8a" strokeWidth={1}>
      {lines.map(({ dot, d }) => (
        <g key={d}>
          <path d={d} />
          <circle cx={dot[0]} cy={dot[1]} r={3} fill="#535146" stroke="none" />
        </g>
      ))}
    </svg>
  );
}

/** Hand-drawn curved arrows for the Before notes. `head` is the two barbs at the tip. */
export function Arrows({ w, h, paths }: { w: number; h: number; paths: string[] }) {
  return (
    <svg aria-hidden className="pointer-events-none absolute inset-0" width={w} height={h} fill="none" stroke="#881631" strokeWidth={1.4} strokeLinecap="round" strokeLinejoin="round">
      {paths.map((d) => (
        <path key={d} d={d} />
      ))}
    </svg>
  );
}
