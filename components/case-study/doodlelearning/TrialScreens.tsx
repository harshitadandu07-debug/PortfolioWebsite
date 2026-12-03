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
// Six checkout variants in a row. Short handoff callouts point with dashed lines at the exact row they describe:
// orange "Content" for copy rules, blue "Spacing" for the layout specs (from the Figma checkout frames, 4px grid).
type Kind = "content" | "spacing";
type Spec = { kind: Kind; text: string; row: number; below?: boolean };
type Variant = { s: Screen; label: string; dy: number; specs: Spec[] };
const variants: Variant[] = [
  { s: screens.monthly, label: "Billing frequency · Monthly", dy: 0, specs: [{ kind: "content", text: "Actual first billing date, calculated from the trial end date.", row: 565 }] },
  { s: screens.single, label: "Plan type · Single child", dy: 0, specs: [{ kind: "spacing", text: "Side padding 16 · Sections 28 apart", row: 351, below: true }] },
  { s: screens.family, label: "Plan type · Family", dy: -40, specs: [{ kind: "content", text: "“Your family” for a family subscription.", row: 400 }] },
  { s: screens.voucher, label: "Voucher applied", dy: 0, specs: [{ kind: "spacing", text: "Timeline rows 16 · Order rows 14", row: 470, below: true }] },
  { s: screens.extended, label: "Extended 30 day trial", dy: 44, specs: [{ kind: "content", text: "Reminder is scheduled 3 days before the trial ends.", row: 446, below: true }] },
  {
    s: screens.annual,
    label: "Billing frequency · Annual",
    dy: 0,
    specs: [
      { kind: "content", text: "Annual subscription amount and billing frequency.", row: 565 },
      { kind: "spacing", text: "Button padding 14 / 40 · Radius 12", row: 1085, below: true },
    ],
  },
];

const V = { w: 1008, h: 720, phoneW: 100, phoneY: 150, top: 20, bottom: 520, cardW: 168, specW: 140 };
// Bottom row: spacing specs sit level; a content note below a phone drops one row lower so neighbours never touch.
const bottomY = (sp: Spec) => (sp.kind === "content" ? V.bottom + 80 : V.bottom);
const TAG = { content: { label: "Content", color: "#e8892b" }, spacing: { label: "Spacing", color: "#3a60fe" } };
const vx = (i: number) => 40 + i * ((V.w - 80 - V.phoneW) / (variants.length - 1));
// Small phone: 5px rim + 2px padding each side, 16px status bar.
const vRowY = (v: Variant, row: number) => V.phoneY + v.dy + 7 + 16 + ((row - (v.s.top ?? 0)) * (V.phoneW - 14)) / v.s.w;
const CARD_H = 66;

function Callout({ spec, className = "", style }: { spec: Spec; className?: string; style?: React.CSSProperties }) {
  const tag = TAG[spec.kind];
  return (
    <div className={`rounded-[10px] bg-[#222] px-3 pb-3 pt-2.5 text-white ${className}`} style={style}>
      <span className="inline-block rounded-[4px] px-1.5 py-px font-body text-[11px] font-semibold leading-[1.4]" style={{ background: tag.color }}>
        {tag.label}
      </span>
      <p className="mt-1.5 font-body text-[12.5px] leading-[1.4]">{spec.text}</p>
    </div>
  );
}

export function TrialVariants() {
  return (
    <figure aria-label="Six checkout variants annotated for developer handoff: content rules and spacing specs" className={surface.panel}>
      <div className="hidden md:block">
        <Fit w={V.w} h={V.h}>
          <div className="relative" style={{ width: V.w, height: V.h }}>
            <svg className="pointer-events-none absolute inset-0 z-10" width={V.w} height={V.h} aria-hidden>
              {variants.flatMap((v, i) =>
                v.specs.map((sp) => {
                  const x = vx(i) + V.phoneW / 2 + (sp.kind === "spacing" ? 22 : 0);
                  const y = vRowY(v, sp.row);
                  const from = sp.below ? bottomY(sp) : V.top + CARD_H;
                  const c = TAG[sp.kind].color;
                  return (
                    <g key={v.label + sp.text}>
                      <line x1={x} y1={from} x2={x} y2={y} stroke={c} strokeWidth={1.5} strokeDasharray="4 4" />
                      <circle cx={x} cy={y} r={3.5} fill={c} />
                    </g>
                  );
                }),
              )}
            </svg>
            {variants.map((v, i) => {
              const x = vx(i);
              return (
                <div key={v.label}>
                  <div className="absolute flex flex-col items-center" style={{ left: x, top: V.phoneY + v.dy, width: V.phoneW }}>
                    <Phone s={v.s} width={V.phoneW} small />
                    <p className="mt-3 w-[150px] text-center font-body text-[12px] leading-[1.4] text-[#3d3d3d]">{v.label}</p>
                  </div>
                  {v.specs.map((sp) => {
                    const cx = x + V.phoneW / 2 + (sp.kind === "spacing" ? 22 : 0);
                    const w = sp.kind === "spacing" ? V.specW : V.cardW;
                    const left = Math.min(Math.max(cx - w / 2, 12), V.w - w - 12);
                    return <Callout key={sp.text} spec={sp} className="absolute" style={{ left, top: sp.below ? bottomY(sp) : V.top, width: w }} />;
                  })}
                </div>
              );
            })}
          </div>
        </Fit>
      </div>
      <div className="grid grid-cols-2 gap-x-4 gap-y-10 px-4 py-10 md:hidden">
        {variants.map((v) => (
          <div key={v.label} className="flex flex-col items-center">
            <div className="w-full max-w-[150px]">
              <Phone s={v.s} width="100%" small />
            </div>
            <p className="mt-3 text-center font-body text-[13px] leading-[1.4] text-[#3d3d3d]">{v.label}</p>
            {v.specs.map((sp) => (
              <Callout key={sp.text} spec={sp} className="mt-3 w-full" />
            ))}
          </div>
        ))}
      </div>
    </figure>
  );
}
