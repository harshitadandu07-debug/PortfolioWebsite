import Image from "next/image";
import Fit from "@/components/ui/Fit";
import { phase, surface, type } from "./tokens";

// Experiment 3's subscription card, before and after: just the Doodle Bundle card from each screen (cropped out of
// the full-page exports), side by side, each with a plain note joined to it by a grey leader line, the same way the
// prototype demos annotate their phones.

const IMG = "/images/case-studies/doodlelearning/prototype";

type Crop = {
  src: string;
  w: number; // export size
  h: number;
  x: number; // crop rectangle in export px
  y: number;
  cw: number;
  ch: number;
  r: number; // the card's corner radius, export px
  top: number; // where the card's border starts, below any tag sitting on it (export px, from y)
  tag?: { x: number; y: number; w: number; h: number }; // a tag that pokes out above the border, kept whole
};

// Old card: plan-before (590 wide), "Doodle Bundle — all four apps!" with its "Best value!" tag.
// Each crop is cut to the card's own border, so none of the page behind it shows.
const OLD: Crop = { src: `${IMG}/plan-before.png`, w: 590, h: 4096, x: 118, y: 2762, cw: 355, ch: 500, r: 12, top: 0 };
// New card: plan-after-subject (804 wide), the Bundle card with its "what's included" bullets.
const NEW: Crop = {
  src: `${IMG}/plan-after-subject.png`,
  w: 804,
  h: 3873,
  x: 178,
  y: 1312,
  cw: 449,
  ch: 606,
  r: 16,
  top: 22,
  tag: { x: 409, y: 1312, w: 172, h: 42 },
};

const CARD_H = 320; // both crops are shown this tall
const CANVAS = { w: 1008, h: 430 };
const TOP = 70;

function Cropped({ c, alt }: { c: Crop; alt: string }) {
  const k = CARD_H / c.ch;
  const W = c.cw * k;
  const T = c.top * k;
  const R = c.r * k;
  // The card's rounded rectangle, plus the tag above it when there is one.
  let clip = `M ${R} ${T} H ${W - R} A ${R} ${R} 0 0 1 ${W} ${T + R} V ${CARD_H - R} A ${R} ${R} 0 0 1 ${W - R} ${CARD_H} H ${R} A ${R} ${R} 0 0 1 0 ${CARD_H - R} V ${T + R} A ${R} ${R} 0 0 1 ${R} ${T} Z`;
  if (c.tag) {
    const tx = (c.tag.x - c.x) * k;
    const ty = (c.tag.y - c.y) * k;
    clip += ` M ${tx} ${ty} H ${tx + c.tag.w * k} V ${ty + c.tag.h * k} H ${tx} Z`;
  }
  return (
    <div className="relative overflow-hidden" style={{ width: W, height: CARD_H, clipPath: `path("${clip}")` }} role="img" aria-label={alt}>
      <Image
        src={c.src}
        alt=""
        width={c.w}
        height={c.h}
        sizes="480px"
        className="absolute max-w-none"
        style={{ width: c.w * k, height: c.h * k, left: -c.x * k, top: -c.y * k }}
        draggable={false}
      />
    </div>
  );
}

const notes = {
  before: { title: "Limited product education", text: "The cards communicated pricing and app names but offered little insight into what children would gain, making it harder for parents new to Doodle to make an informed choice." },
  after: { title: "Clearer product value", text: "We added short descriptions highlighting what's included and how Doodle supports children's learning, helping parents who are new to the product make a more informed subscription choice." },
};

const NOTE_W = 220;
const GAP = 28;
const OLD_X = NOTE_W + GAP + 10;
const NEW_X = 540;

function Note({ side }: { side: "before" | "after" }) {
  const n = notes[side];
  return (
    <p className={`${type.small} text-[#2b2b2b]`}>
      <b className="mb-1 block font-semibold">{n.title}</b>
      {n.text}
    </p>
  );
}

export default function CardCompare() {
  const oldW = OLD.cw * (CARD_H / OLD.ch);
  const newW = NEW.cw * (CARD_H / NEW.ch);
  // Where each line meets its card: the old card's "all four apps!" line, the new card's bullets.
  const oldY = TOP + (3062 - OLD.y) * (CARD_H / OLD.ch);
  const newY = TOP + (1605 - NEW.y) * (CARD_H / NEW.ch);
  const oldRim = OLD_X + (119 - OLD.x) * (CARD_H / OLD.ch);
  const newRim = NEW_X + (623 - NEW.x) * (CARD_H / NEW.ch);
  const afterNoteX = newRim + GAP;
  return (
    <figure aria-label="The Doodle Bundle subscription card before and after the redesign" className={surface.panel}>
      <div className="hidden md:block">
        <Fit w={CANVAS.w} h={CANVAS.h}>
          <div className="relative" style={{ width: CANVAS.w, height: CANVAS.h }}>
            <p className={`${phase.label} ${phase.before} absolute text-center`} style={{ left: OLD_X, top: 32, width: oldW }}>
              Before
            </p>
            <p className={`${phase.label} ${phase.after} absolute text-center`} style={{ left: NEW_X, top: 32, width: newW }}>
              After
            </p>
            <div className="absolute" style={{ left: OLD_X, top: TOP }}>
              <Cropped c={OLD} alt="Old Doodle Bundle card: name, “all four apps!” and the price" />
            </div>
            <div className="absolute" style={{ left: NEW_X, top: TOP }}>
              <Cropped c={NEW} alt="New Doodle Bundle card: name, three ticked lines on what's included, and the price" />
            </div>
            <svg className="pointer-events-none absolute inset-0" width={CANVAS.w} height={CANVAS.h} aria-hidden>
              <path d={`M ${NOTE_W} ${oldY} L ${oldRim} ${oldY}`} stroke="#c9c9c9" strokeWidth={1.5} />
              <circle cx={oldRim} cy={oldY} r={4} fill="#c9c9c9" />
              <path d={`M ${newRim} ${newY} L ${afterNoteX - 6} ${newY}`} stroke="#c9c9c9" strokeWidth={1.5} />
              <circle cx={newRim} cy={newY} r={4} fill="#c9c9c9" />
            </svg>
            <div className="absolute -translate-y-1/2 text-right" style={{ left: 0, top: oldY, width: NOTE_W - 8 }}>
              <Note side="before" />
            </div>
            <div className="absolute -translate-y-1/2" style={{ left: afterNoteX, top: newY, width: CANVAS.w - afterNoteX - 16 }}>
              <Note side="after" />
            </div>
          </div>
        </Fit>
      </div>
      <div className="space-y-10 px-5 py-8 md:hidden">
        {(["before", "after"] as const).map((side) => (
          <div key={side} className="flex flex-col items-center gap-4">
            <p className={`${phase.label} ${phase[side]}`}>{side === "before" ? "Before" : "After"}</p>
            <Cropped c={side === "before" ? OLD : NEW} alt={side === "before" ? "Old Doodle Bundle card" : "New Doodle Bundle card"} />
            <div className="w-full max-w-[420px] border-l-2 border-[#c9c9c9] pl-3">
              <Note side={side} />
            </div>
          </div>
        ))}
      </div>
    </figure>
  );
}
