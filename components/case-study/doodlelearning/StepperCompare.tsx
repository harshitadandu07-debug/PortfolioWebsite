import Image from "next/image";
import { phase, surface, type } from "./tokens";

// Experiment 4: how the signup showed progress. Before, each page had its own numbered box (cropped from the three
// old screens), so a parent only ever saw the step they were on. After, every page carries the same three-step
// progress bar (Harshita's Figma "Step Indicator", node 389:1545), drawn here in code so each step's state shows.

type Crop = { src: string; w: number; h: number; x: number; y: number; cw: number; ch: number };

const old: { crop: Crop; alt: string; width: number }[] = [
  {
    crop: { src: "/images/case-studies/doodlelearning/prototype/plan-before.png", w: 590, h: 4096, x: 116, y: 446, cw: 358, ch: 280 },
    alt: "Old step 1 box: “Your selection”",
    width: 160,
  },
  {
    crop: { src: "/images/case-studies/doodlelearning/prototype/signin-before.png", w: 804, h: 3443, x: 159, y: 27, cw: 489, ch: 384 },
    alt: "Old step 2 box: “Create an account”",
    width: 160,
  },
  {
    crop: { src: "/images/case-studies/doodlelearning/trial/checkout-before.png", w: 1206, h: 2622, x: 241, y: 549, cw: 728, ch: 270 },
    alt: "Old step 3 box: “Order summary”",
    width: 220,
  },
];

const STEPS = ["Create Parent Account", "Choose Plan", "Order Summary"];
const BLUE = "#0a84ff";

function Cropped({ c, alt, width }: { c: Crop; alt: string; width: number }) {
  const k = width / c.cw;
  return (
    <div className="relative overflow-hidden" style={{ width, height: c.ch * k }} role="img" aria-label={alt}>
      <Image
        src={c.src}
        alt=""
        width={c.w}
        height={c.h}
        sizes={`${Math.round(c.w * k * 2)}px`}
        className="absolute max-w-none"
        style={{ width: c.w * k, height: c.h * k, left: -c.x * k, top: -c.y * k }}
        draggable={false}
      />
    </div>
  );
}

// The new progress bar at one step: done and current steps in blue, the rest grey.
function Stepper({ at }: { at: number }) {
  return (
    <div className="w-full max-w-[280px] rounded-[16px] bg-white px-3 py-5" role="img" aria-label={`Progress bar on step ${at + 1} of 3`}>
      <div className="relative grid grid-cols-3">
        {[0, 1].map((i) => (
          <span
            key={i}
            className="absolute top-[13px] h-[3px]"
            style={{ left: `${(i * 2 + 1) * (100 / 6)}%`, width: `${100 / 3}%`, background: i < at ? BLUE : "#dcdcdc" }}
          />
        ))}
        {STEPS.map((label, i) => (
          <div key={label} className="relative flex flex-col items-center">
            <span
              className="flex h-[29px] w-[29px] items-center justify-center rounded-full font-body text-[14px] font-bold"
              style={i <= at ? { background: BLUE, color: "white" } : { background: "white", color: "#9a9a9a", boxShadow: "inset 0 0 0 2px #dcdcdc" }}
            >
              {i + 1}
            </span>
            <span className={`mt-2 text-center font-body text-[11px] font-bold leading-[1.25] ${i <= at ? "text-[#2b2b2b]" : "text-[#9a9a9a]"}`}>{label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

const notes = {
  before: "Each page only showed its own step, so parents couldn’t tell how much of the signup was left.",
  after: "The same progress bar sits on every page, showing all three steps and where the parent is.",
};

export default function StepperCompare() {
  return (
    <figure aria-label="Signup progress before and after: separate step boxes, then one progress bar" className={`${surface.panel} space-y-12 px-5 py-10 md:px-12 md:py-12`}>
      <div>
        <p className={`${phase.label} ${phase.before}`}>Before</p>
        {/* Each old box sits on a white card like the new bar, so the page cut out with it blends in. */}
        <div className="mt-6 grid justify-items-center gap-6 md:grid-cols-3">
          {old.map((o) => (
            <div key={o.alt} className="flex w-full max-w-[280px] items-center justify-center rounded-[16px] bg-white px-3 py-5">
              <Cropped c={o.crop} alt={o.alt} width={o.width} />
            </div>
          ))}
        </div>
        <p className={`mt-6 ${type.small} ${surface.red}`}>{notes.before}</p>
      </div>
      <div>
        <p className={`${phase.label} ${phase.after}`}>After</p>
        <div className="mt-6 grid justify-items-center gap-6 md:grid-cols-3">
          {STEPS.map((s, i) => (
            <Stepper key={s} at={i} />
          ))}
        </div>
        <p className={`mt-6 ${type.small} ${surface.green}`}>{notes.after}</p>
      </div>
    </figure>
  );
}
