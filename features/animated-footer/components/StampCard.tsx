import { CONTACT_EMAIL } from "../utils/animationConfig";

type Props = { width: number; height: number };

const RALEWAY = { fontFamily: "var(--font-raleway), Raleway, sans-serif" } as const;
const BITE = 13; // radius of the stamp's perforation bites, design px
const STEP = 40; // distance between bites along an edge

// The outline of a postage stamp: a rectangle with half-circle bites taken out along every edge. Traced clockwise, so
// every bite is an arc with sweep-flag 0, which curves into the stamp.
function stampPath(w: number, h: number) {
  const edge = (len: number) => {
    const n = Math.max(1, Math.floor((len - STEP / 2) / STEP));
    const pad = (len - n * STEP) / 2;
    return Array.from({ length: n }, (_, i) => pad + STEP / 2 + i * STEP); // bite centres
  };
  let d = `M0 0`;
  for (const x of edge(w)) d += ` L${x - BITE} 0 A${BITE} ${BITE} 0 0 0 ${x + BITE} 0`;
  d += ` L${w} 0`;
  for (const y of edge(h)) d += ` L${w} ${y - BITE} A${BITE} ${BITE} 0 0 0 ${w} ${y + BITE}`;
  d += ` L${w} ${h}`;
  for (const x of edge(w).reverse()) d += ` L${x + BITE} ${h} A${BITE} ${BITE} 0 0 0 ${x - BITE} ${h}`;
  d += ` L0 ${h}`;
  for (const y of edge(h).reverse()) d += ` L0 ${y + BITE} A${BITE} ${BITE} 0 0 0 0 ${y - BITE}`;
  return d + " Z";
}

/**
 * The contact postcard: a postage stamp drawn in the same black line art as the girl and the puppy, tilted a little,
 * with a note and my email on it.
 */
export default function StampCard({ width, height }: Props) {
  const inset = 30;
  return (
    <div style={{ position: "relative", width, height, transform: "rotate(-2.5deg)" }}>
      <svg width={width} height={height} viewBox={`-3 -3 ${width + 6} ${height + 6}`} style={{ position: "absolute", inset: -3, overflow: "visible" }} aria-hidden>
        <defs>
          {/* A slight wobble, so the lines read as drawn by hand rather than ruled. */}
          <filter id="af-sketch" x="-5%" y="-5%" width="110%" height="110%">
            <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="4" />
            <feDisplacementMap in="SourceGraphic" scale="2.6" />
          </filter>
        </defs>
        <g filter="url(#af-sketch)">
          <path d={stampPath(width, height)} fill="#fff" stroke="#111" strokeWidth={3.2} strokeLinejoin="round" />
          <rect x={inset} y={inset} width={width - inset * 2} height={height - inset * 2} fill="#fefcf3" stroke="#111" strokeWidth={2} />
          {/* A little doodled star in the corner. */}
          <path
            d={`M${width - inset - 46} ${height - inset - 58} l7 15 16 2 -12 11 3 16 -14 -8 -14 8 3 -16 -12 -11 16 -2 z`}
            fill="none"
            stroke="#111"
            strokeWidth={2}
            strokeLinejoin="round"
          />
        </g>
      </svg>
      <div style={{ position: "absolute", inset: inset + 28, display: "flex", flexDirection: "column", justifyContent: "center", color: "#111" }}>
        <p style={{ ...RALEWAY, fontSize: 34, lineHeight: 1.15, fontWeight: 700, margin: 0 }}>
          You scrolled all the way
          <br />
          to the end.
        </p>
        <p style={{ ...RALEWAY, fontSize: 34, lineHeight: 1.15, fontWeight: 500, margin: "8px 0 0", fontStyle: "italic" }}>
          Clearly, we should cook something up!
        </p>
        <p style={{ ...RALEWAY, fontSize: 22, fontWeight: 600, margin: "26px 0 0" }}>
          Contact me at:{" "}
          <a href={`mailto:${CONTACT_EMAIL}`} style={{ color: "inherit", textDecoration: "underline", textUnderlineOffset: 4, pointerEvents: "auto" }}>
            {CONTACT_EMAIL}
          </a>
        </p>
      </div>
    </div>
  );
}
