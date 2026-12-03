import Image from "next/image";
import Fit from "@/components/ui/Fit";
import { surface, type } from "./tokens";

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
  stepper: { top: number; clear: Row }; // where the new stepper goes, and the old one's band to blank out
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
} satisfies Record<string, Screen>;

const pct = (v: number, of: number) => `${(v / of) * 100}%`;

// The phone frame from the prototype demos (soft grey rim, white glass), sized by `width`. Everything inside is in
// percentages of the screen, so the same frame works at any size (`width` may be a number or e.g. "100%").
function Phone({ s, width, mark, small = false }: { s: Screen; width: number | string; mark?: Row; small?: boolean }) {
  const rim = small ? 5 : 7;
  const pad = 2;
  const status = small ? 16 : 24;
  const screenW = typeof width === "number" ? width - (rim + pad) * 2 : 180;
  return (
    <div className={`border-[#dadada] bg-white ${small ? "rounded-[30px]" : "rounded-[44px]"}`} style={{ width, padding: pad, borderWidth: rim }}>
      <div className={`relative overflow-hidden bg-white ${small ? "rounded-[24px]" : "rounded-[35px]"}`}>
        <div className={`flex items-center justify-between bg-white font-body font-semibold text-black ${small ? "px-4 text-[8px]" : "px-6 text-[11px]"}`} style={{ height: status }}>
          <span>9:41</span>
          <span className="flex items-center gap-1" aria-hidden>
            <span className="h-[6px] w-[10px] rounded-[1.5px] bg-black" />
            <span className="h-[6px] w-[13px] rounded-[2px] border border-black/40 p-px">
              <span className="block h-full w-3/4 rounded-[1px] bg-black" />
            </span>
          </span>
        </div>
        <div className="relative overflow-hidden" style={{ aspectRatio: `${s.w} / ${s.crop}` }}>
          <Image src={s.src} alt="" width={s.w} height={s.h} sizes={`${screenW * 2}px`} className="absolute inset-x-0 top-0 h-auto w-full" draggable={false} />
          <div className="absolute inset-x-0 bg-white" style={{ top: pct(s.stepper.clear[0], s.crop), height: pct(s.stepper.clear[1] - s.stepper.clear[0], s.crop) }} />
          <Image src={STEPPER} alt="" width={804} height={208} sizes={`${screenW * 2}px`} className="absolute inset-x-0 h-auto w-full" style={{ top: pct(s.stepper.top, s.crop) }} draggable={false} />
          {mark && (
            <div
              className="absolute inset-x-[3%] rounded-[8px] border-2 border-[#3a60fe] bg-[#3a60fe]/[0.06] shadow-[0_0_0_3px_rgba(58,96,254,0.15)]"
              style={{ top: pct(mark[0], s.crop), height: pct(mark[1] - mark[0], s.crop) }}
            />
          )}
        </div>
      </div>
    </div>
  );
}

// ── Box 1: the trial screen, with what was wrong and what changed ───────────────────────────────────────────────
const problem = "Although we communicated the price, parents had limited visibility into what would happen during the trial and how they could cancel.";
const changes = [
  { text: "We introduced a trial timeline to make the financial commitment predictable before parents entered their card details.", row: 350 },
  { text: "We highlighted the existing reminder email to reassure parents who might worry about forgetting to cancel.", row: 475 },
  { text: "We placed cancellation information directly below the CTA, addressing a potential concern right when parents were deciding whether to proceed.", row: 1110 },
];
const details = [
  { text: "The header always says “Free trial’s timeline” when there’s a free trial.", row: 350, labelY: 330 },
  { text: "Actual first billing date, calculated from the trial end date.", row: 565, labelY: 450 },
];

const C = { w: 1008, h: 800 };
const PHONE_W = 248;
const PX = (C.w - PHONE_W) / 2;
const PY = 40;
const SCREEN_W = PHONE_W - 18;
const SCREEN_Y = PY + 9 + 24;
const K = SCREEN_W / screens.monthly.w;
const y = (row: number) => SCREEN_Y + row * K;
const NOTE_GAP = 34;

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

export function TrialMain() {
  const rightX = PX + PHONE_W + NOTE_GAP;
  const leftEdge = PX - NOTE_GAP;
  const cardY = [150, 360, 650];
  return (
    <figure aria-label="The redesigned checkout with a free trial timeline, annotated" className={surface.panel}>
      <div className="hidden md:block">
        <Fit w={C.w} h={C.h}>
          <div className="relative" style={{ width: C.w, height: C.h }}>
            <div className="absolute" style={{ left: PX, top: PY }}>
              <Phone s={screens.monthly} width={PHONE_W} />
            </div>
            <svg className="pointer-events-none absolute inset-0" width={C.w} height={C.h} aria-hidden>
              {changes.map((c, i) => (
                <Line key={c.row} from={rightX} to={PX + PHONE_W} ly={cardY[i]} py={y(c.row)} />
              ))}
              {details.map((n) => (
                <Line key={n.row} from={leftEdge} to={PX} ly={n.labelY} py={y(n.row)} />
              ))}
            </svg>
            {changes.map((c, i) => (
              <p key={c.row} className={`absolute w-[300px] -translate-y-1/2 ${type.small} ${surface.green}`} style={{ left: rightX, top: cardY[i] }}>
                {c.text}
              </p>
            ))}
            <p className={`absolute w-[270px] -translate-y-1/2 ${type.small} ${surface.red}`} style={{ left: leftEdge - 270, top: 140 }}>
              {problem}
            </p>
            {details.map((n) => (
              <p key={n.row} className={`absolute w-[230px] -translate-y-1/2 text-right ${type.small} text-[#2b2b2b]`} style={{ left: leftEdge - 238, top: n.labelY }}>
                {n.text}
              </p>
            ))}
          </div>
        </Fit>
      </div>
      <div className="flex flex-col items-center gap-6 px-5 py-8 md:hidden">
        <Phone s={screens.monthly} width={248} />
        <div className="w-full max-w-[420px] space-y-3">
          <p className={`${type.small} ${surface.red}`}>{problem}</p>
          {changes.map((c) => (
            <p key={c.row} className={`${type.small} ${surface.green}`}>
              {c.text}
            </p>
          ))}
          {details.map((n) => (
            <p key={n.row} className={`${type.small} border-l-2 border-[#c9c9c9] pl-3 text-[#2b2b2b]`}>
              {n.text}
            </p>
          ))}
        </div>
      </div>
    </figure>
  );
}

// ── Box 2: designing beyond the happy path ─────────────────────────────────────────────────────────────────────
const variants: { s: Screen; label: string; note: string; mark: Row }[] = [
  { s: screens.monthly, label: "Billing frequency · Monthly", note: "Actual first billing date, calculated from the trial end date.", mark: [528, 602] },
  { s: screens.annual, label: "Billing frequency · Annual", note: "Annual subscription amount and billing frequency.", mark: [528, 602] },
  { s: screens.single, label: "Plan type · Single child", note: "The header always says “Free trial’s timeline” when there’s a free trial.", mark: [330, 372] },
  { s: screens.family, label: "Plan type · Family", note: "“Your family” for a family subscription.", mark: [372, 428] },
  { s: screens.extended, label: "Extended 30 day trial", note: "Reminder is scheduled 3 days before the trial ends.", mark: [410, 482] },
  { s: screens.lifetime, label: "Lifetime subscription", note: "A one-time payment, so there’s no trial timeline to show.", mark: [316, 394] },
  { s: screens.voucher, label: "Voucher applied", note: "Displaying the discounted first payment.", mark: [486, 596] },
];

export function TrialVariants() {
  return (
    <figure aria-label="Seven checkout variants: billing frequency, plan type, extended trial, lifetime and voucher" className={`${surface.panel} px-4 py-10 md:px-8 md:py-12`}>
      <div className="flex flex-wrap justify-center gap-y-12">
        {variants.map((v) => (
          <div key={v.label} className="flex w-1/2 flex-col items-center px-2 md:w-1/4 md:px-3">
            <div className="w-full max-w-[172px]">
              <Phone s={v.s} width="100%" mark={v.mark} small />
            </div>
            <p className="mt-4 text-center font-body text-[14px] font-semibold leading-[1.4] text-[#1e1e1e]">{v.label}</p>
            <p className="mt-1 max-w-[200px] text-center font-body text-[13px] leading-[1.45] text-[#6a6a6a]">{v.note}</p>
          </div>
        ))}
      </div>
    </figure>
  );
}
