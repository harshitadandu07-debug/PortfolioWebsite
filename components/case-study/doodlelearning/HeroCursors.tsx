import type { CSSProperties } from "react";

// Cursor labels over the Discovery Education hero phones, animated like the Bloom hero's (same keyframes in
// globals.css): each cursor glides in, its frosted label pops open, then it wanders like a collaborator's cursor.
// Positions are cursor tips on the hero's 1440 × 641 canvas, kept in the open blue sky above the phones so the labels stay readable.

const W = 1440;
const H = 641;
const labels = [
  { text: "How we rethought our free trial signup journey", x: 200, y: 95, delay: 0.3, path: "a", side: "right" as const, from: [-70, 40] },
  { text: "Helping more families start their DoodleLearning journey", x: 1300, y: 150, delay: 0.7, path: "b", side: "left" as const, from: [70, -40] },
];

export default function HeroCursors() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 hidden lg:block">
      {labels.map((l) => (
        <div
          key={l.text}
          className="absolute motion-reduce:!animate-none"
          style={
            {
              left: `${(l.x / W) * 100}%`,
              top: `${(l.y / H) * 100}%`,
              "--from-x": `${l.from[0]}px`,
              "--from-y": `${l.from[1]}px`,
              animation: [
                `bloom-cursor-in 0.9s cubic-bezier(0.22, 1, 0.36, 1) ${l.delay}s both`,
                `bloom-cursor-${l.path} 9s cubic-bezier(0.45, 0, 0.25, 1) ${l.delay + 2}s infinite`,
              ].join(", "),
            } as CSSProperties
          }
        >
          <svg width="18" height="18" viewBox="0 0 26 26" className={`absolute top-0 ${l.side === "left" ? "-left-[18px] -scale-x-100" : "left-0"}`}>
            <path d="M3 3L23 10L14 13L10 23L3 3Z" fill="#ffffff" fillOpacity="0.9" stroke="#3a7bf0" strokeWidth="1.5" strokeLinejoin="round" />
          </svg>
          <p
            style={{ animation: `bloom-label-in 0.35s cubic-bezier(0.34, 1.56, 0.64, 1) ${l.delay + 0.75}s both`, transformOrigin: l.side === "left" ? "top right" : "top left" }}
            className={`absolute top-[20px] whitespace-nowrap motion-reduce:!animate-none ${l.side === "left" ? "right-[14px]" : "left-[14px]"} rounded-full border border-white/60 bg-white/20 px-4 py-2 font-body text-[15px] text-white shadow-[0_6px_16px_rgba(0,40,120,0.18)] backdrop-blur-md`}
          >
            {l.text}
          </p>
        </div>
      ))}
    </div>
  );
}
