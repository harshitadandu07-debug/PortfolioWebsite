import type { CSSProperties } from "react";

// Glass cursor labels on the Discovery Education hero, from Harshita's Figma hero (nodes 353:3148 and 353:3151):
// a frosted pill (20% light fill, glass blur, bright rim) with a matching glass cursor. Text is 13px, a touch above
// Figma's 12px so it stays legible as the hero scales down. They render inside the hero's 1440 × 641 Fit canvas, so they scale and stay aligned with the phones at every width. Motion matches the
// Bloom hero (glide in, label pops, then a slow wander), but the entrance avoids `filter`, which would stop the
// label's backdrop blur from working.

const labels = [
  // Cursor tip sits at the label's top-right corner; the label hangs off to its left.
  { text: "How we rethought our free trial signup journey", right: 1440 - 374, top: 391, width: undefined, cursor: { x: 352, y: 356, flip: true }, delay: 0.3, path: "a", from: [-70, 40] },
  // Cursor tip at the label's top-left corner; the label wraps to two lines like the Figma frame.
  { text: "Helping more families start their DoodleLearning journey", left: 1096, top: 451, width: 262, cursor: { x: 1076, y: 441, flip: false }, delay: 0.7, path: "b", from: [70, -40] },
];

export default function HeroCursors() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 hidden md:block">
      {labels.map((l) => (
        <div
          key={l.text}
          className="absolute inset-0 motion-reduce:!animate-none"
          style={
            {
              "--from-x": `${l.from[0]}px`,
              "--from-y": `${l.from[1]}px`,
              animation: [
                `de-cursor-in 0.9s cubic-bezier(0.22, 1, 0.36, 1) ${l.delay}s both`,
                `bloom-cursor-${l.path} 9s cubic-bezier(0.45, 0, 0.25, 1) ${l.delay + 2}s infinite`,
              ].join(", "),
            } as CSSProperties
          }
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 20 20"
            className={`absolute ${l.cursor.flip ? "-scale-x-100" : ""} drop-shadow-[0_2px_4px_rgba(0,40,120,0.25)]`}
            style={{ left: l.cursor.x, top: l.cursor.y }}
          >
            <path d="M1.5 1.5L18 7.6L10.6 10.1L7.9 18L1.5 1.5Z" fill="rgba(255,255,255,0.35)" stroke="rgba(255,255,255,0.9)" strokeWidth="1.2" strokeLinejoin="round" />
          </svg>
          <p
            className="absolute rounded-full border border-white/45 bg-[rgba(225,224,224,0.2)] px-[23px] py-[12px] font-body text-[13px] font-medium leading-[1.2] text-white shadow-[inset_0_1px_1px_rgba(255,255,255,0.65),inset_0_-1px_2px_rgba(255,255,255,0.25),0_6px_18px_rgba(0,40,120,0.18)] backdrop-blur-[6px] backdrop-saturate-150 motion-reduce:!animate-none"
            style={{
              left: "left" in l ? l.left : undefined,
              right: "right" in l ? l.right : undefined,
              top: l.top,
              width: l.width,
              whiteSpace: l.width ? "normal" : "nowrap",
              animation: `bloom-label-in 0.35s cubic-bezier(0.34, 1.56, 0.64, 1) ${l.delay + 0.75}s both`,
              transformOrigin: l.cursor.flip ? "top right" : "top left",
            }}
          >
            {l.text}
          </p>
        </div>
      ))}
    </div>
  );
}
