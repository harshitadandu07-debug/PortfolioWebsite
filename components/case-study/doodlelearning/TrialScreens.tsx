import Image from "next/image";
import Fit from "@/components/ui/Fit";
import Marked from "./Marked";
import { note, phase, phone, surface } from "./tokens";

// Experiment 2, trial transparency. The checkout screens come from the Figma frame "Frame 36" (node 392:1704),
// exported at 4x into public/images/case-studies/doodlelearning/trial. They sit in the same light-grey phone frame as
// the prototype demos, with the new progress stepper laid over their old one, and small annotations taken from
// Harshita's sticky notes.

const DIR = "/images/case-studies/doodlelearning/trial";
const STEPPER = "/images/case-studies/doodlelearning/prototype/stepper.png";

type Row = [number, number]; // top and bottom of a row, in export px
type Screen = {
  src: string;
  w: number; // export width (396 or 376)
  h: number; // export height
  crop: number; // export px shown, dropping the empty space under the last line
  top?: number; // export px dropped from the top (a real phone's status bar)
  stepper?: { top: number; clear: Row }; // where the new stepper goes, and the old one's band to blank out
};

const S396 = { w: 396, stepper: { top: 161, clear: [150, 305] as Row } };
const S376 = { w: 376, stepper: { top: 149, clear: [140, 292] as Row } };

const screens = {
  monthly: { src: `${DIR}/monthly.png`, h: 1233, crop: 1140, ...S396 },
  annual: { src: `${DIR}/annual.png`, h: 1233, crop: 1140, ...S396 },
  single: { src: `${DIR}/single-child.png`, h: 1233, crop: 1140, ...S396 },
  family: { src: `${DIR}/family.png`, h: 1233, crop: 1140, ...S396 },
  extended: { src: `${DIR}/extended-trial.png`, h: 1151, crop: 1070, ...S376 },
  lifetime: { src: `${DIR}/lifetime.png`, h: 895, crop: 790, ...S376 },
  voucher: { src: `${DIR}/voucher.png`, h: 1220, crop: 1120, ...S376 },
  // The live checkout before the redesign (a phone screenshot, Figma "IMG_9371"), keeping its old stepper; its own
  // status bar and the browser's address pill are cut off.
  checkoutBefore: { src: `${DIR}/checkout-before.png`, w: 1206, h: 2622, top: 178, crop: 2420 },
  // The redesign (Figma "Option 5 — Hero total"), with the new stepper laid over its old one.
  checkoutAfter: { src: `${DIR}/checkout-after.png`, w: 804, h: 2462, crop: 2300, stepper: { top: 346, clear: [300, 620] } },
} satisfies Record<string, Screen>;

const pct = (v: number, of: number) => `${(v / of) * 100}%`;

// The phone frame from the prototype demos (soft grey rim, white glass), sized by `width`. Everything inside is in
// percentages of the screen, so the same frame works at any size (`width` may be a number or e.g. "100%").
function Phone({ s, width, mark, small = false }: { s: Screen; width: number | string; mark?: Row; small?: boolean }) {
  const rim = small ? 5 : 7;
  const pad = 2;
  const status = small ? 16 : 24;
  const screenW = typeof width === "number" ? width - (rim + pad) * 2 : 180;
  const top = s.top ?? 0;
  const view = s.crop - top; // visible height, in export px
  return (
    <div className={`border-[#dadada] bg-white ${phone.outer}`} style={{ width, padding: pad, borderWidth: rim }}>
      <div className={`relative overflow-hidden bg-white ${small ? "rounded-[7px]" : phone.inner}`}>
        <div className={`flex items-center justify-between bg-white font-body font-semibold text-black ${small ? "px-4 text-[8px]" : "px-6 text-[11px]"}`} style={{ height: status }}>
          <span>9:41</span>
          <span className="flex items-center gap-1" aria-hidden>
            <span className="h-[6px] w-[10px] rounded-[1.5px] bg-black" />
            <span className="h-[6px] w-[13px] rounded-[2px] border border-black/40 p-px">
              <span className="block h-full w-3/4 rounded-[1px] bg-black" />
            </span>
          </span>
        </div>
        <div className="relative overflow-hidden" style={{ aspectRatio: `${s.w} / ${view}` }}>
          <Image src={s.src} alt="" width={s.w} height={s.h} sizes={`${screenW * 2}px`} className="absolute inset-x-0 top-0 h-auto w-full" style={{ top: pct(-top, view) }} draggable={false} />
          {/* Blank everything past the crop, so a shorter page ends in plain white. */}
          <div className="absolute inset-x-0 bottom-0 bg-white" style={{ top: pct(s.crop - top, view) }} />
          {s.stepper && (
            <>
              <div className="absolute inset-x-0 bg-white" style={{ top: pct(s.stepper.clear[0] - top, view), height: pct(s.stepper.clear[1] - s.stepper.clear[0], view) }} />
              <Image src={STEPPER} alt="" width={804} height={208} sizes={`${screenW * 2}px`} className="absolute inset-x-0 h-auto w-full" style={{ top: pct(s.stepper.top - top, view) }} draggable={false} />
            </>
          )}
          {mark && (
            <div
              className="absolute inset-x-[3%] rounded-[8px] border-2 border-[#3a60fe] bg-[#3a60fe]/[0.06] shadow-[0_0_0_3px_rgba(58,96,254,0.15)]"
              style={{ top: pct(mark[0] - top, view), height: pct(mark[1] - mark[0], view) }}
            />
          )}
        </div>
      </div>
    </div>
  );
}

// ── Box 1: the checkout before and after, with what was wrong and what changed ────────────────────────────────
const problem = "Parents were hesitant to start the free trial because they worried about forgetting to cancel and being charged.";
const changes = [
  { text: "We added a trial timeline to show parents when their trial starts and when billing begins.", mark: "trial timeline", row: 790 },
  { text: "Introduced reminder emails to address concerns about forgetting to cancel.", mark: "reminder emails", row: 950 },
  { text: "We added cancellation details below the CTA to bring more transparency to the trial signup.", mark: "cancellation details below the CTA", row: 2210 },
];

// Same layout as the prototype demos: Before on the left with its note outside it, After on the right.
const C = { w: 1200, h: 800 };
const NOTE_W = 250;
const GAP = 34;
const MARGIN = 24;
const PHONE_W = 248;
const PY = 64;
const PHONE_X = { before: MARGIN + NOTE_W + GAP, after: C.w - MARGIN - NOTE_W - GAP - PHONE_W };
const SCREEN_W = PHONE_W - 18;
const SCREEN_Y = PY + 9 + 24;
const BEFORE = screens.checkoutBefore;
const AFTER = screens.checkoutAfter;
const yAfter = (row: number) => SCREEN_Y + row * (SCREEN_W / AFTER.w);
const yBefore = (row: number) => SCREEN_Y + (row - (BEFORE.top ?? 0)) * (SCREEN_W / BEFORE.w);
const PROBLEM_ROW = 1915; // "Total to pay in 7 days": the only hint of what comes next

function Line({ from, to, ly, py }: { from: number; to: number; ly: number; py: number }) {
  // From the label edge (`from`, at the label's height `ly`) to the phone rim (`to`, level with the row `py`).
  const elbow = from < to ? from + 14 : from - 14;
  const d = ly === py ? `M ${from} ${ly} L ${to} ${py}` : `M ${from} ${ly} L ${elbow} ${ly} L ${elbow} ${py} L ${to} ${py}`;
  return (
    <>
      <path d={d} fill="none" stroke="#c9c9c9" strokeWidth={1.5} />
      <circle cx={to} cy={py} r={4} fill="#c9c9c9" />
    </>
  );
}

function Label({ side }: { side: "before" | "after" }) {
  return <p className={`${phase.label} ${phase[side]}`}>{side === "before" ? "Before" : "After"}</p>;
}

export function TrialMain() {
  const rightX = PHONE_X.after + PHONE_W + GAP;
  const leftX = PHONE_X.before - GAP;
  const cardY = [230, 430, 690];
  const problemY = yBefore(PROBLEM_ROW);
  return (
    <figure aria-label="The checkout before and after adding a free trial timeline, annotated" className={surface.panel}>
      <div className="hidden md:block">
        <Fit w={C.w} h={C.h}>
          <div className="relative" style={{ width: C.w, height: C.h }}>
            {(["before", "after"] as const).map((side) => (
              <div key={side}>
                <div className="absolute flex justify-center" style={{ left: PHONE_X[side], top: PY - 36, width: PHONE_W }}>
                  <Label side={side} />
                </div>
                <div className="absolute" style={{ left: PHONE_X[side], top: PY }}>
                  <Phone s={side === "before" ? BEFORE : AFTER} width={PHONE_W} />
                </div>
              </div>
            ))}
            <svg className="pointer-events-none absolute inset-0" width={C.w} height={C.h} aria-hidden>
              <Line from={leftX} to={PHONE_X.before} ly={problemY} py={problemY} />
              {changes.map((c, i) => (
                <Line key={c.row} from={rightX} to={PHONE_X.after + PHONE_W} ly={cardY[i]} py={yAfter(c.row)} />
              ))}
            </svg>
            <p className={`absolute -translate-y-1/2 ${note.text} ${surface.red}`} style={{ left: MARGIN, top: problemY, width: NOTE_W }}>
              {problem}
            </p>
            {changes.map((c, i) => (
              <p key={c.row} className={`absolute -translate-y-1/2 ${note.text} ${surface.green}`} style={{ left: rightX, top: cardY[i], width: NOTE_W }}>
                <Marked text={c.text} mark={c.mark} />
              </p>
            ))}
          </div>
        </Fit>
      </div>
      <div className="space-y-12 px-5 py-8 md:hidden">
        <div className="flex flex-col items-center gap-4">
          <Label side="before" />
          <Phone s={BEFORE} width={248} />
          <p className={`w-full max-w-[420px] ${note.text} ${surface.red}`}>{problem}</p>
        </div>
        <div className="flex flex-col items-center gap-4">
          <Label side="after" />
          <Phone s={AFTER} width={248} />
          <div className="w-full max-w-[420px] space-y-3">
            {changes.map((c) => (
              <p key={c.row} className={`${note.text} ${surface.green}`}>
                <Marked text={c.text} mark={c.mark} />
              </p>
            ))}
          </div>
        </div>
      </div>
    </figure>
  );
}

// ── Box 2: designing beyond the happy path, laid out as a developer handoff ──────────────────────────────────
// Six checkout variants, big, three to a row. The monthly one carries redlines (spacing and sizes measured off the
// export, in design px on a 4px grid). Small, quiet "Content" notes sit beside a screen with a faint leader to the
// exact row whose copy changes.
type Variant = { s: Screen; label: string; content?: { text: string; row: number } };
const variants: Variant[] = [
  { s: screens.monthly, label: "Billing frequency · Monthly", content: { text: "Actual first billing date, calculated from the trial end date.", row: 565 } },
  { s: screens.single, label: "Plan type · Single child" },
  { s: screens.family, label: "Plan type · Family", content: { text: "“Your family” for a family subscription.", row: 400 } },
  { s: screens.voucher, label: "Voucher applied" },
  { s: screens.extended, label: "Extended 30 day trial", content: { text: "Reminder is scheduled 3 days before the trial ends.", row: 446 } },
  { s: screens.annual, label: "Billing frequency · Annual", content: { text: "Annual subscription amount and billing frequency.", row: 565 } },
];

const PW = 190; // phone width
const COL = 322;
const ROW = 600;
const V = { w: 1008, h: 40 + ROW * 2, noteW: 112 };
const px = (i: number) => 24 + (i % 3) * COL;
const py = (i: number) => 40 + Math.floor(i / 3) * ROW;
const K = (PW - 14) / 396; // export px → canvas px (all variants export at ~396 wide; scaled per screen below)
const rowY = (v: Variant, i: number, row: number) => py(i) + 7 + 16 + ((row - (v.s.top ?? 0)) * (PW - 14)) / v.s.w;
const sx = (ex: number) => px(0) + 7 + ex * K;
const sy = (ey: number) => py(0) + 7 + 16 + ey * K;
const PINK = "#f0447e";
const LEAD = "#d8a46f";

// Redlines on the monthly screen, in its export px.
type Red = { a: [number, number]; b: [number, number]; label: string; at: "left" | "right" | "above" | "below" };
const reds: Red[] = [
  { a: [0, 812], b: [20, 812], label: "20", at: "below" }, // side padding
  { a: [10, 356], b: [10, 381], label: "24", at: "left" }, // title to first row
  { a: [10, 415], b: [10, 445], label: "28", at: "left" }, // row to row
  { a: [200, 594], b: [200, 670], label: "72", at: "right" }, // timeline to order summary
  { a: [79, 1028], b: [316, 1028], label: "224", at: "above" }, // button width
  { a: [330, 1039], b: [330, 1085], label: "44", at: "right" }, // button height
];

function Redline({ r }: { r: Red }) {
  const [x1, y1, x2, y2] = [sx(r.a[0]), sy(r.a[1]), sx(r.b[0]), sy(r.b[1])];
  const horiz = y1 === y2;
  const t = 3;
  const off = { left: [-20, 0], right: [14, 0], above: [0, -8], below: [0, 9] }[r.at];
  const mx = (x1 + x2) / 2 + off[0];
  const my = (y1 + y2) / 2 + off[1];
  const w = r.label.length * 5 + 6;
  return (
    <g opacity={0.85}>
      <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={PINK} strokeWidth={0.75} />
      {horiz ? (
        <>
          <line x1={x1} y1={y1 - t} x2={x1} y2={y1 + t} stroke={PINK} strokeWidth={0.75} />
          <line x1={x2} y1={y2 - t} x2={x2} y2={y2 + t} stroke={PINK} strokeWidth={0.75} />
        </>
      ) : (
        <>
          <line x1={x1 - t} y1={y1} x2={x1 + t} y2={y1} stroke={PINK} strokeWidth={0.75} />
          <line x1={x2 - t} y1={y2} x2={x2 + t} y2={y2} stroke={PINK} strokeWidth={0.75} />
        </>
      )}
      <rect x={mx - w / 2} y={my - 5.5} width={w} height={11} rx={2} fill={PINK} />
      <text x={mx} y={my + 3} textAnchor="middle" fontSize={8} fontWeight={600} fill="white" fontFamily="inherit">
        {r.label}
      </text>
    </g>
  );
}

function Note({ text, className = "", style }: { text: string; className?: string; style?: React.CSSProperties }) {
  return (
    <div className={`rounded-[6px] border border-[#e7e2dc] bg-white/80 px-2 py-1.5 ${className}`} style={style}>
      <span className="block font-body text-[8.5px] font-semibold uppercase tracking-[0.1em] text-[#c58a4f]">Content</span>
      <p className="mt-0.5 font-body text-[10px] leading-[1.4] text-[#6a6a6a]">{text}</p>
    </div>
  );
}

export function TrialVariants() {
  return (
    <figure aria-label="Checkout variants annotated as a developer handoff: redlined spacing and sizes, and content rules" className={surface.panel}>
      <div className="hidden md:block">
        <Fit w={V.w} h={V.h}>
          <div className="relative" style={{ width: V.w, height: V.h }}>
            {variants.map((v, i) => {
              const noteX = px(i) + PW + 14;
              return (
                <div key={v.label}>
                  <div className="absolute flex flex-col items-center" style={{ left: px(i), top: py(i), width: PW }}>
                    <Phone s={v.s} width={PW} small />
                    <p className="mt-3 text-center font-body text-[12px] leading-[1.4] text-[#6a6a6a]">{v.label}</p>
                  </div>
                  {v.content && (
                    <Note text={v.content.text} className="absolute -translate-y-1/2" style={{ left: noteX, top: rowY(v, i, v.content.row), width: V.noteW }} />
                  )}
                </div>
              );
            })}
            <svg className="pointer-events-none absolute inset-0 overflow-visible" width={V.w} height={V.h} aria-hidden>
              {reds.map((r) => (
                <Redline key={r.label + r.a.join()} r={r} />
              ))}
              {variants.map((v, i) => {
                if (!v.content) return null;
                const y = rowY(v, i, v.content.row);
                const x0 = px(i) + PW - 18;
                return (
                  <g key={v.label} opacity={0.7}>
                    <line x1={x0} y1={y} x2={px(i) + PW + 14} y2={y} stroke={LEAD} strokeWidth={1} strokeDasharray="3 3" />
                    <circle cx={x0} cy={y} r={2.5} fill={LEAD} />
                  </g>
                );
              })}
            </svg>
          </div>
        </Fit>
      </div>
      <div className="grid grid-cols-2 gap-x-4 gap-y-10 px-4 py-10 md:hidden">
        {variants.map((v) => (
          <div key={v.label} className="flex flex-col items-center">
            <div className="w-full max-w-[170px]">
              <Phone s={v.s} width="100%" small />
            </div>
            <p className="mt-3 text-center font-body text-[12px] leading-[1.4] text-[#6a6a6a]">{v.label}</p>
            {v.content && <Note text={v.content.text} className="mt-2 w-full" />}
          </div>
        ))}
      </div>
    </figure>
  );
}
