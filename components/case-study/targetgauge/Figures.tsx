import Image from "next/image";
import { Noto_Sans } from "next/font/google";
import type { ReactNode } from "react";
import ClipVideo from "../VideoControls";
import Fit from "@/components/ui/Fit";
import Swipe from "@/components/ui/Swipe";
import { phase, space, surface, type } from "../doodlelearning/tokens";
import { Arrows, Leaders, Note, Verdict } from "./Notes";

// The figures of the Target Gauge case study (Figma frame 554:212 and the iteration frames to its right). Annotated
// figures are drawn on a 928px canvas, the width of the case-study column, so their 12px notes are 12px on desktop.

export const IMG = "/images/case-studies/targetgauge";
export const VID = "/videos/case-studies/targetgauge";
const W = 928;
const noto = Noto_Sans({ subsets: ["latin"], weight: ["400", "700"], display: "swap", preload: false });

export function Caption({ children }: { children: ReactNode }) {
  return <figcaption className={`${type.caption} ${space.caption} text-center`}>{children}</figcaption>;
}

function Canvas({ h, label, caption, children }: { h: number; label: string; caption: ReactNode; children: ReactNode }) {
  return (
    <figure>
      <Swipe label={label} min={800}>
        <div className={surface.panel}>
          <Fit w={W} h={h}>
            <div className="relative" style={{ width: W, height: h }}>{children}</div>
          </Fit>
        </div>
      </Swipe>
      <Caption>{caption}</Caption>
    </figure>
  );
}

/** Her prototype playing through a week and a half, cropped to the dialog's own rounded edge. */
export function PrototypeVideo({ className = "", ...controls }: { className?: string; inCard?: boolean; corner?: string }) {
  return (
    <ClipVideo
      {...controls}
      src={`${VID}/prototype-story.mp4`}
      poster={`${IMG}/prototype-poster.jpg`}
      label="The redesigned target gauge: stars are earned day by day, rewards unlock along the bar, and the oldest day leaves as a new one starts"
      className={`aspect-[1168/806] w-full rounded-[5.14%/7.44%] ${className}`}
    />
  );
}

// ── Preview ─────────────────────────────────────────────────────────────────────────────────────────────────────
const sky = "relative overflow-hidden rounded-[8px]";
/** The blue light behind the redesigned screens, here and in the wrap-up. Fills its (relative) card. */
export function Glow() {
  return <Image src={`${IMG}/after-bg.jpg`} alt="" fill sizes="(min-width: 1024px) 928px, 100vw" className="object-cover" />;
}

export function Preview() {
  return (
    <div className="grid gap-x-4 gap-y-8 md:grid-cols-2">
      <figure className="md:col-span-2">
        <div className={`${sky} flex aspect-[326/200] items-center justify-center md:aspect-[1008/433]`}>
          <Glow />
          <div className="z-[1] w-[85%] overflow-hidden rounded-[8px] bg-white">
            <ClipVideo
              inCard
              small
              src={`${VID}/rolling-window.mp4`}
              poster={`${IMG}/rolling-window-poster.jpg`}
              label="The seven-day strip rolling forward: the oldest day slides out, a new day slides in and the star moves along the bar"
              className="aspect-[1104/412] w-full"
            />
          </div>
        </div>
        <Caption>Micro-animations clarify how rolling seven-day targets work</Caption>
      </figure>
      <figure>
        <div className={`${sky} aspect-[500/215]`}>
          <Glow />
          <Image src={`${IMG}/linear-gauge-v3.png`} alt="A straight progress bar from red to yellow to green, with the star at 26 of 50, an open lock at the first checkpoint and a closed one at the second" width={1500} height={645} sizes="(min-width: 768px) 456px, 100vw" className="absolute inset-0 h-full w-full object-cover" />
        </div>
        <Caption>Linear progress with checkpoints makes targets feel achievable</Caption>
      </figure>
      <figure>
        <div className={`${sky} flex aspect-[500/215] items-center justify-center`}>
          <Glow />
          <div className="relative w-[88%] overflow-hidden rounded-[8px] bg-white">
            <Image src={`${IMG}/streaks-and-rewards.png`} alt="My collection with a treasure chest, a current streak of 4 weeks, a longest streak of 10 weeks and streak savers" width={882} height={296} sizes="(min-width: 768px) 400px, 80vw" className="h-auto w-full" />
          </div>
        </div>
        <Caption>Weekly streaks and rewards encourage consistent learning</Caption>
      </figure>
    </div>
  );
}

// ── The problem: three overlapping circles ──────────────────────────────────────────────────────────────────────
const circles = [
  { name: ["Student’s problem"], text: "Students struggled to understand their progress, felt discouraged despite their efforts, and were not always guided towards healthy learning habits", bg: "#dabffe" },
  { name: ["Business", "opportunities"], text: "Encourage consistent engagement to support long-term subscription retention and reduce customer support enquiries", bg: "#7de4ff" },
  { name: ["Technical", "constraints"], text: "Limited engineering resources and technical dependencies required careful scoping and cross-functional alignment", bg: "#ffe39a" },
];
export function ProblemVenn() {
  const R = 116;
  const at = [
    { cx: 464, cy: 156, tx: 464, ty: 126, note: { left: 604, top: 74, width: 240 } },
    { cx: 372, cy: 302, tx: 352, ty: 322, note: { left: 52, top: 276, width: 184, textAlign: "right" as const } },
    { cx: 556, cy: 302, tx: 576, ty: 322, note: { left: 692, top: 276, width: 184 } },
  ];
  return (
    <figure className={space.media}>
      <div className={surface.panel}>
        <div className="hidden md:block">
          <Fit w={W} h={458}>
            <div className="relative" style={{ width: W, height: 458 }}>
              {/* Overlap colors are Figma's own. */}
              <svg aria-hidden className="absolute inset-0" width={W} height={458}>
                <defs>
                  {at.map((c, i) => (
                    <clipPath key={i} id={`tg-venn-${i}`}><circle cx={c.cx} cy={c.cy} r={R} /></clipPath>
                  ))}
                </defs>
                {at.map((c, i) => <circle key={i} cx={c.cx} cy={c.cy} r={R} fill={circles[i].bg} />)}
                <circle cx={at[1].cx} cy={at[1].cy} r={R} fill="#6fc4ff" clipPath="url(#tg-venn-0)" />
                <circle cx={at[2].cx} cy={at[2].cy} r={R} fill="#edc69a" clipPath="url(#tg-venn-0)" />
                <g clipPath="url(#tg-venn-1)">
                  <circle cx={at[2].cx} cy={at[2].cy} r={R} fill="#c0d99b" />
                  <circle cx={at[2].cx} cy={at[2].cy} r={R} fill="#b5c89c" clipPath="url(#tg-venn-0)" />
                </g>
              </svg>
              {at.map((c, i) => (
                <div key={i}>
                  <p className="absolute -translate-x-1/2 -translate-y-1/2 whitespace-nowrap text-center font-body text-[12px] font-bold uppercase leading-[18px] tracking-[0.03em] text-black" style={{ left: c.tx, top: c.ty }}>
                    {circles[i].name.map((l) => <span key={l} className="block">{l}</span>)}
                  </p>
                  <p className="absolute text-pretty font-body text-[12px] font-normal leading-[18px] text-[#5f5f5f]" style={c.note}>{circles[i].text}</p>
                </div>
              ))}
            </div>
          </Fit>
        </div>
        {/* Phones: the same three, as a list. */}
        <ul className="space-y-6 p-6 md:hidden">
          {circles.map((c) => (
            <li key={c.name[0]} className="flex gap-4">
              <span aria-hidden className="mt-0.5 size-6 shrink-0 rounded-full" style={{ background: c.bg }} />
              <div>
                <p className="type-h3 text-[#1e1e1e]">{c.name.join(" ")}</p>
                <p className="mt-1 type-body-s text-[#3d3d3d]">{c.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
      <Caption>What prompted us to reimagine the <i>‘target gauge’</i></Caption>
    </figure>
  );
}

// ── Explorations: her collage (Figma 829:7860), exported at 3x without its border, which the panel draws ──────────
// Figma 846:13465. The screenshots and the scales are one picture; the questions are live text in the annotation style, at
// their Figma positions (1008 → 928 wide).
const questions: { x: number; y: number; w: number; text: string }[] = [
  { x: 137, y: 46, w: 160, text: "Does missing a day need to feel like failure?" },
  { x: 220, y: 189, w: 130, text: "Bartle’s player types" },
  { x: 154, y: 210, w: 180, text: "Visual inspo for progression" },
  { x: 411, y: 148, w: 170, text: "How do students know when they’ve done enough?" },
  { x: 264, y: 300, w: 140, text: "Can we celebrate effort before students reach their target?" },
  { x: 626, y: 83, w: 176, text: "Could rewards unintentionally encourage excessive usage?" },
  { x: 842, y: 44, w: 70, text: "Onboarding" },
];
export function CompetitiveAnalysis() {
  const H = 438;
  return (
    <figure className={space.media}>
      <Swipe label="Competitive analysis" min={800}>
        <div className={surface.panel}>
          <Fit w={W} h={H}>
            <div className="relative" style={{ width: W, height: H }}>
              <Image src={`${IMG}/competitive-analysis.webp`} alt="Screenshots of streaks, rewards, progress bars and level maps from fitness apps, games and learning platforms, beside a sketch of scales weighing business needs (repeat visits, engagement) against student needs (healthy habits, confidence), captioned: reward consistency, not volume" width={3024} height={1428} sizes="(min-width: 1024px) 928px, 800px" className="absolute inset-0 h-full w-full" />
              {questions.map((q) => (
                <p key={q.text} className="absolute text-pretty font-body text-[12px] font-normal leading-[18px] text-[#1e1e1e]" style={{ left: q.x, top: q.y, width: q.w }}>
                  {q.text}
                </p>
              ))}
            </div>
          </Fit>
        </div>
      </Swipe>
    </figure>
  );
}

export function Explorations() {
  return (
    <figure className={space.media}>
      <Swipe label="Design explorations" min={800}>
        <div className={surface.panel}>
          <Image src={`${IMG}/explorations-v2.webp`} alt="Dozens of explorations along a diverge, explore and converge path: round, straight and winding gauges, weekly and monthly star charts, calendars, badges, treasure chests and streak cards" width={3024} height={1428} sizes="(min-width: 1024px) 928px, 800px" className="block h-auto w-full" />
        </div>
      </Swipe>
    </figure>
  );
}

// ── Decision 1 ──────────────────────────────────────────────────────────────────────────────────────────────────
const D1 = 500;
function DialogText({ x, y, w, title, sub, size }: { x: number; y: number; w: number; title: string; sub: string; size: number }) {
  return (
    <div className={`${noto.className} absolute text-center`} style={{ left: x, top: y, width: w }}>
      <p className="font-bold leading-[1.2] text-[#424242]" style={{ fontSize: size }}>{title}</p>
      <p className="mt-2 leading-[1.3] text-[#6b6b6b]" style={{ fontSize: size * 0.57 }}>{sub}</p>
    </div>
  );
}

export function AchievableFinal() {
  const H = 612;
  return (
    <Canvas h={H} label="The gauge before and after" caption="Linear progression with a clear endpoint and intermediate checkpoints to create a sense of moving towards a goal and rewarding progress">
      {/* Before and After sit side by side; the notes go above and below so both screens stay large. */}
      <p className={`${phase.label} ${phase.before} absolute text-center`} style={{ left: 32, top: 32, width: 278 }}>Before</p>
      <DialogText x={36} y={166} w={270} size={20} title="My 7-day target" sub="Earn some more stars to reach the green zone." />
      <Image src={`${IMG}/gauge-before.png`} alt="The old round gauge: red, yellow and green zones with 25 and 50 marked part-way, and a red zone past the green" width={406} height={385} className="absolute" style={{ left: 55, top: 238, width: 232, height: "auto" }} />
      <Note tone="bad" align="center" x={26} y={504} w={138} mark="Unclear progression:">Multiple visual indicators make progress difficult to interpret.</Note>
      <Note tone="bad" align="center" x={178} y={504} w={138} mark="Unclear endpoint:">The green zone extends beyond the target, making completion unclear.</Note>
      <Arrows w={W} h={H} paths={[
        "M92 496 C78 474 76 448 92 426", "M79 429 L93 425 L92 440",
        "M250 496 C260 482 256 468 241 458", "M243 471 L240 457 L254 461",
      ]} />

      <p className={`${phase.label} ${phase.after} absolute text-center`} style={{ left: 344, top: 32, width: 552 }}>After</p>
      <div className="absolute rounded-[25px] bg-white" style={{ left: 344, top: 144, width: 552 }}>
        <Image src={`${IMG}/linear-modal.png`} alt="The new target: a straight bar with the star at 26 of 50, two locks as checkpoints and a strip of the last seven days" width={918} height={561} sizes="(min-width: 1024px) 552px, 480px" className="h-auto w-full" />
      </div>
      <Leaders w={W} h={H} lines={[
        { dot: [548, 288], d: "M548 288 H440 V130" },
        { dot: [792, 216], d: "M792 216 V130" },
        { dot: [643, 331], d: "M643 331 V496" },
        { dot: [811, 342], d: "M811 342 V496" },
      ]} />
      <Note align="center" x={340} y={72} w={200} mark="Intermediate checkpoints:">Recognise smaller achievements along the way.</Note>
      <Note align="center" x={712} y={108} w={160} mark="Actionable subtitles" />
      <Note align="center" x={567} y={504} w={152} mark="Subtler colour zones:">Reduce the negative emphasis on incomplete progress.</Note>
      <Note align="center" x={741} y={504} w={140} mark="Linear progression with a clear end point" />
    </Canvas>
  );
}

export function AchievablePath() {
  return (
    <Canvas h={D1} label="Iteration 2" caption="Upward trajectory and a neutral color palette">
      <Verdict y={36} w={440}>Moving backwards undermines the sense of progress, and removing color zones eliminates familiar visual cues.</Verdict>
      <DialogText x={264} y={148} w={400} size={22} title="My 7-day target" sub="Earn some more stars to reach the green zone." />
      <Image src={`${IMG}/iteration-path.png`} alt="A winding lilac path climbing from a star at 0, through 25, to a green circle at 50" width={612} height={622} className="absolute" style={{ left: 352, top: 222, width: 236, height: "auto" }} />
      <Note align="right" x={140} y={378} w={196} mark="Neutral color palette:">to encourage progress without implying underperformance.</Note>
      <Note x={604} y={272} w={200} mark="Upward trajectory:">Creates a sense of moving forward and getting closer to a goal.</Note>
    </Canvas>
  );
}

export function AchievableThresholds() {
  return (
    <Canvas h={D1} label="Iteration 1" caption="Neutral starting point and adjusted thresholds">
      <Verdict y={36} w={300}>Limited recognition of achievement and motivation to reach their goal</Verdict>
      <Image src={`${IMG}/iteration-thresholds.png`} alt="The round gauge again, now with the star at 0 in the middle, 10 and 25 marked, and the green zone ending at 50" width={635} height={602} className="absolute" style={{ left: 342, top: 188, width: 244, height: "auto" }} />
      <Leaders w={W} h={D1} lines={[
        { dot: [496, 201], d: "M496 201 H604" },
        { dot: [474, 396], d: "M474 396 V424 H326" },
      ]} />
      <Note x={612} y={192} w={220} mark="Adjusted thresholds:">The personal target of 50 stars becomes the endpoint rather than the beginning of the green zone.</Note>
      <Note align="right" x={100} y={354} w={218} mark="Neutral starting point:">Starting at 0 frames the beginning as an opportunity to make progress rather than a state of failure.</Note>
      <Note x={612} y={374} w={220} mark="Minimal development effort:">Retains the existing gauge structure, limiting the scope of changes.</Note>
    </Canvas>
  );
}

// ── Decision 2 ──────────────────────────────────────────────────────────────────────────────────────────────────
const D2 = 498;
export function RollingFinal() {
  return (
    <Canvas h={D2} label="The rolling target" caption="7-day activity strip and micro-animation to explain how the rolling weekly targets work">
      <div className="absolute shadow-[0_12px_32px_-16px_rgba(0,0,0,0.25)]" style={{ left: 194, top: 36, width: 540, borderRadius: 28 }}>
        <PrototypeVideo corner="-bottom-[60px] right-0 gap-2" />
      </div>
      <Note align="right" x={24} y={246} w={154} mark="Animated rolling window:">Visualise days entering and leaving the seven-day window.</Note>
      <Note x={750} y={150} w={154} mark="Remove the overusage zone:">But retain the underlying overusage mechanics.</Note>
      <Note x={750} y={250} w={154} mark="7-day activity strip:">showing the days that are part of the rolling window and stars earned each day.</Note>
      <Note align="center" x={334} y={428} w={260} mark="Lifetime stars badge:">Reassure students that earned stars are never lost.</Note>
    </Canvas>
  );
}

export function RollingIteration() {
  return (
    <Canvas h={D2} label="Iteration 1" caption="Displaying current day and using percentage indicators">
      <Verdict y={36} w={580}>Students cannot anticipate which stars will stop counting, and the day indicator may imply a fixed weekly cycle rather than a rolling target.</Verdict>
      <div className="absolute rounded-[16px] bg-white" style={{ left: 194, top: 150, width: 540 }}>
        <Image src={`${IMG}/iteration-day-percentage.png`} alt="A progress bar labelled Day 4 on the left and 35% on the right, with the star at 30 and a current streak card below" width={1068} height={609} className="h-auto w-full" />
      </div>
      <Note align="right" x={24} y={292} w={154} mark="Displays the current day alongside target progress." />
      <Note x={750} y={292} w={154} mark="Percentage indicator:">Helps students gauge how close they are to completing their target at a glance.</Note>
    </Canvas>
  );
}

// ── Decision 3 ──────────────────────────────────────────────────────────────────────────────────────────────────
const learners = [
  { title: "Student A: One long learning session", days: [50, 0, 0, 0, 0, 0, 0, 0], result: "All 50 stars leave the target on Day 8", color: "#c93636" },
  { title: "Student B: Little and often", days: [10, 10, 0, 10, 10, 0, 10, 0], result: "Only 10 stars leave the target on Day 8", color: "#2a7f3b" },
];
export function LearnersChart() {
  const COL = 48;
  return (
    <figure className={space.media}>
      <div className={`${surface.panel} grid gap-12 px-4 py-10 md:grid-cols-2 md:gap-4 md:px-6 md:py-14`}>
        {learners.map((l) => (
          <div key={l.title} className="min-w-0">
            <p className="text-center type-body-s font-semibold text-black">{l.title}</p>
            <Fit w={400} h={276} className="mt-4">
              <div className="relative" style={{ width: 400, height: 276 }} role="img" aria-label={`Stars earned from day 1 to day 8: ${l.days.join(", ")}. ${l.result}.`}>
                <div className="absolute rounded-[10px] border-2 border-dashed border-[#0088ff]" style={{ left: 4, top: 0, width: COL * 7 + 8, height: 196 }} />
                {l.days.map((n, i) => (
                  <div key={i} className="absolute flex flex-col items-center justify-end" style={{ left: 8 + i * COL, top: 8, width: COL, height: 176 }}>
                    <span className={`font-body text-[16px] font-semibold leading-[20px] ${n ? "text-black" : "text-[#6f7887]"}`}>{n}</span>
                    <span className={n ? "mt-1 w-[31px] rounded-[5px] bg-[#0088ff]" : "mt-1 w-[31px] rounded-full bg-[#d9dde3]"} style={{ height: n ? n * 2.3 : 3 }} />
                    <span className="mt-3 font-body text-[14px] font-semibold leading-[18px] text-black">D{i + 1}</span>
                  </div>
                ))}
                <p className="absolute text-center font-body text-[14px] font-semibold leading-[18px] text-[#0072d6]" style={{ left: 4, top: 206, width: COL * 7 + 8 }}>Initial 7-day window</p>
                <svg aria-hidden className="absolute inset-0" width={400} height={276} fill="none" stroke={l.color} strokeWidth={2} strokeDasharray="4 4">
                  <path d={`M${8 + COL / 2} 206 V242 H${8 + COL * 7.5} V206`} />
                </svg>
                <p className="absolute inset-x-0 text-center font-body text-[16px] font-semibold leading-[20px]" style={{ top: 256, color: l.color }}>{l.result}</p>
              </div>
            </Fit>
          </div>
        ))}
      </div>
      <Caption>The same 50 stars, earned in one session or spread across the week</Caption>
    </figure>
  );
}

// Two crops of the finished dialog placed as in Figma 829:6702: header top left, days and streaks bottom right.
function Crop({ x, y, w, from, to, alt }: { x: number; y: number; w: number; from: number; to: number; alt: string }) {
  const full = (w * 1146) / 1376;
  const r = (w * 48) / 1376;
  return (
    <div className="absolute overflow-hidden" role="img" aria-label={alt} style={{ left: x, top: y, width: w, height: full * (to - from) }}>
      <div className="absolute left-0 bg-white" style={{ top: -full * from, width: w, height: full, borderRadius: r }}>
        <Image src={`${IMG}/final-modal.png`} alt="" width={1376} height={1146} sizes={`${w * 2}px`} className="h-full w-full max-w-none" />
      </div>
    </div>
  );
}
export function ConsistencyFinal() {
  return (
    <Canvas h={560} label="Rewarding consistency" caption="Weekly streaks and rewards encourage consistent learning">
      <Crop x={40} y={40} w={560} from={0} to={0.192} alt="Dialog header: You’ve done great work today! Come back tomorrow to earn more stars." />
      <Note x={620} y={62} w={200} mark="Positive completion state:">Celebrates daily practice and encourages repeat visits</Note>
      <Crop x={328} y={177} w={560} from={0.414} to={1} alt="Stars earned on each of the last seven days, the collection chest, and current and longest streaks" />
      <Note align="right" x={148} y={198} w={160} mark="Daily stars earned:">Make daily efforts visible to encourage repeat practice throughout the week.</Note>
      <Note align="right" x={452} y={466} w={200} mark="Weekly streaks:">Reward consistent practice while allowing students to take rest days.</Note>
      <Note x={684} y={466} w={204} mark="Longest streak:">Encourage healthy self-competition by motivating students to beat their personal best.</Note>
    </Canvas>
  );
}
