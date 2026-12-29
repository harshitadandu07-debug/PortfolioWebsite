import Fit from "@/components/ui/Fit";

// Experiment 1's sign-up order, before and after: three steps left to right, with the "If abandoned" branch dropping
// to Limited access under the step where the account gets made. Drawn on Figma's 658-wide frame.

type Step = { title: string; sub: string };
const BOX_W = 172;
const BOX_H = 63;
const GAP = 71; // arrow room between boxes

function Box({ s, x, y, w = BOX_W, dashed = false, strong = false }: { s: Step; x: number; y: number; w?: number; dashed?: boolean; strong?: boolean }) {
  return (
    <div
      className={`absolute flex flex-col items-center justify-center gap-[3px] rounded-[10px] bg-white ${dashed ? "border-dashed" : "border-solid"}`}
      style={{ left: x, top: y, width: w, height: BOX_H, borderColor: "#111", borderWidth: strong ? 1.4 : 0.7 }}
    >
      <p className="font-body text-[15.5px] font-semibold leading-none text-[#111]">{s.title}</p>
      <p className="font-body text-[11.3px] font-medium leading-none text-[#666]">{s.sub}</p>
    </div>
  );
}

// Arrows are the SVGs exported from the Figma frame.
const Right = ({ x, y }: { x: number; y: number }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img src="/images/case-studies/doodlelearning/flow/arrow-right.svg" alt="" className="absolute" style={{ left: x, top: y - 5.2 }} width={50.2} height={10.4} />
);

const Down = ({ x, y, h }: { x: number; y: number; h: number }) => (
  <>
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img src="/images/case-studies/doodlelearning/flow/arrow-down.svg" alt="" className="absolute" style={{ left: x - 5.2, top: y }} width={10.4} height={h} />
    <p className="absolute font-body text-[11.3px] font-medium text-[#666]" style={{ left: x + 10, top: y + h / 2 - 8 }}>
      If abandoned
    </p>
  </>
);

// Phones: the same steps top to bottom at full text size. The abandoned branch hangs under its step, indented.
function PhoneFlow({ steps, accountAt }: { steps: Step[]; accountAt: number }) {
  const box = "flex flex-col items-center justify-center gap-1 rounded-[10px] bg-white px-4 py-3 text-center font-body";
  const Text = ({ s }: { s: Step }) => (
    <>
      <p className="text-[15px] font-semibold leading-[20px] text-[#111]">{s.title}</p>
      <p className="text-[13px] font-medium leading-[18px] text-[#666]">{s.sub}</p>
    </>
  );
  const Arrow = () => (
    // eslint-disable-next-line @next/next/no-img-element
    <img src="/images/case-studies/doodlelearning/flow/arrow-down.svg" alt="" width={10.4} height={32} className="h-8 w-[10.4px]" />
  );
  return (
    <ol className="sm:hidden">
      {steps.map((s, i) => (
        <li key={s.title}>
          <div className={`${box} border border-[#111]`}><Text s={s} /></div>
          {i === accountAt && (
            <div className="ml-8">
              <div className="flex items-center gap-2 py-1 pl-6">
                <Arrow />
                <span className="font-body text-[13px] font-medium text-[#666]">If abandoned</span>
              </div>
              <div className={`${box} border border-dashed border-[#111]`}><Text s={{ title: "Limited access", sub: "Parent profile set up" }} /></div>
            </div>
          )}
          {i < steps.length - 1 && <div className="flex justify-center py-1"><Arrow /></div>}
        </li>
      ))}
    </ol>
  );
}

export default function FlowDiagram({ steps, accountAt }: { steps: Step[]; accountAt: number }) {
  const W = BOX_W * 3 + GAP * 2;
  const cx = accountAt * (BOX_W + GAP) + BOX_W / 2;
  const limitedW = 216;
  const limitedX = Math.min(W - limitedW, Math.max(0, cx - limitedW / 2));
  return (
    <>
    <PhoneFlow steps={steps} accountAt={accountAt} />
    <div className="max-sm:hidden">
    <Fit w={W} h={192}>
      <div className="relative" style={{ width: W, height: 192 }} role="img" aria-label={`${steps.map((s) => s.title).join(", then ")}. If abandoned at ${steps[accountAt].title}: Limited access.`}>
        {steps.map((s, i) => (
          <Box key={s.title} s={s} x={i * (BOX_W + GAP)} y={0} strong={i === accountAt && accountAt === steps.length - 1} />
        ))}
        {[0, 1].map((i) => (
          <Right key={i} x={i * (BOX_W + GAP) + BOX_W + 10} y={BOX_H / 2} />
        ))}
        <Down x={cx} y={BOX_H + 6} h={53} />
        <Box s={{ title: "Limited access", sub: "Parent profile set up" }} x={limitedX} y={BOX_H + 66} w={limitedW} dashed />
      </div>
    </Fit>
    </div>
    </>
  );
}
