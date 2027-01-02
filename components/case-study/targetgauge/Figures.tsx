import Image from "next/image";
import { Noto_Sans } from "next/font/google";
import type { ReactNode } from "react";
import AutoVideo from "@/components/home/AutoVideo";
import Fit from "@/components/ui/Fit";
import Swipe from "@/components/ui/Swipe";
import { phase, space, surface, type } from "../doodlelearning/tokens";
import { Arrows, Leaders, Note, Verdict } from "./Notes";

// The figures of the Target Gauge case study (Figma frame 554:212 and the iteration frames to its right). Annotated
// figures are drawn on a 928px canvas, the width of the case-study column, so their 14px notes are 14px on desktop.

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
export function PrototypeVideo({ className = "" }: { className?: string }) {
  return (
    <AutoVideo
      src={`${VID}/prototype-story.mp4`}
      poster={`${IMG}/prototype-poster.jpg`}
      aria-label="The redesigned target gauge: stars are earned day by day, rewards unlock along the bar, and the oldest day leaves as a new one starts"
      className={`block aspect-[1168/806] w-full rounded-[5.14%/7.44%] object-cover ${className}`}
    />
  );
}

// ── Preview ─────────────────────────────────────────────────────────────────────────────────────────────────────
const sky = "overflow-hidden rounded-[8px] bg-gradient-to-b from-[#9cccff] to-[#0075f2]";

export function Preview() {
  return (
    <div className="grid gap-x-4 gap-y-8 md:grid-cols-2">
      <figure className="md:col-span-2">
        <div className={`${sky} flex aspect-[1008/433] items-center justify-center`}>
          <div className="w-[85%] overflow-hidden rounded-[8px] bg-white">
            <AutoVideo
              src={`${VID}/rolling-window.mp4`}
              poster={`${IMG}/rolling-window-poster.jpg`}
              aria-label="The seven-day strip rolling forward: the oldest day slides out, a new day slides in and the star moves along the bar"
              className="block aspect-[1104/412] w-full object-cover"
            />
          </div>
        </div>
        <Caption>Micro-animations clarify how rolling seven-day targets work</Caption>
      </figure>
      <figure>
        <div className={`${sky} relative aspect-[500/215]`}>
          <Image src={`${IMG}/linear-gauge.png`} alt="A straight progress bar from red to yellow to green, with the star at 26 of 50 and a lock at each checkpoint" width={1246} height={424} sizes="(min-width: 768px) 380px, 75vw" className="absolute left-0 top-[18%] h-auto w-[83%] max-w-none" />
        </div>
        <Caption>Linear progress with checkpoints makes targets feel achievable</Caption>
      </figure>
      <figure>
        <div className={`${sky} flex aspect-[500/215] items-center justify-center`}>
          <div className="w-[88%] overflow-hidden rounded-[8px] bg-white">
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
    { cx: 464, cy: 156, tx: 464, ty: 126, note: { left: 604, top: 70, width: 264 } },
    { cx: 372, cy: 302, tx: 352, ty: 322, note: { left: 40, top: 272, width: 196, textAlign: "right" as const } },
    { cx: 556, cy: 302, tx: 576, ty: 322, note: { left: 692, top: 272, width: 196 } },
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
                  <p className="absolute -translate-x-1/2 -translate-y-1/2 whitespace-nowrap text-center font-body text-[14px] font-bold uppercase leading-[18px] tracking-[0.03em] text-black" style={{ left: c.tx, top: c.ty }}>
                    {circles[i].name.map((l) => <span key={l} className="block">{l}</span>)}
                  </p>
                  <p className="absolute font-body text-[14px] leading-[20px] text-[#5f5f5f]" style={c.note}>{circles[i].text}</p>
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

// ── Explorations: streak card variations from the same Figma page ───────────────────────────────────────────────
export function Explorations() {
  const tile = (src: string, w: number, h: number, alt: string, width: number) => (
    <Image src={`${IMG}/explorations/${src}.png`} alt={alt} width={w} height={h} sizes="280px" className="h-auto max-w-full rounded-[11px] bg-white" style={{ width }} />
  );
  return (
    <figure className={space.media}>
      <div className={`${surface.panel} grid items-center justify-items-center gap-8 px-6 py-10 md:grid-cols-3 md:px-10 md:py-14`}>
        <div className="flex flex-col items-center gap-8">
          {tile("compact-rows", 696, 432, "Streak card with current and longest streak as compact rows", 232)}
          {tile("saver-first", 744, 432, "Streak card that leads with streak savers", 248)}
        </div>
        {tile("vertical-stack", 504, 684, "Streak card with everything stacked vertically", 190)}
        <div className="flex flex-col items-center gap-8">
          {tile("saver-sidebar", 864, 336, "Streak card with streak savers in a sidebar", 260)}
          {tile("current-led", 660, 564, "Streak card led by the current streak", 220)}
        </div>
      </div>
      <Caption>Some of the streak and reward variations I explored</Caption>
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
  return (
    <Canvas h={D1} label="The gauge before and after" caption="Linear progression with a clear endpoint and intermediate checkpoints to create a sense of moving towards a goal and rewarding progress">
      <p className={`${phase.label} ${phase.before} absolute text-center`} style={{ left: 190, top: 36, width: 220 }}>Before</p>
      <DialogText x={170} y={124} w={260} size={18} title="My 7-day target" sub="Earn some more stars to reach the green zone." />
      <Image src={`${IMG}/gauge-before.png`} alt="The old round gauge: red, yellow and green zones with 25 and 50 marked part-way, and a red zone past the green" width={406} height={385} className="absolute" style={{ left: 226, top: 192, width: 148, height: "auto" }} />
      <Note tone="bad" align="right" x={16} y={92} w={138} mark="Vague guidance:">what students unlock is not surfaced</Note>
      <Note tone="bad" align="right" x={16} y={214} w={150} mark="Unclear progression:">Multiple visual indicators make progress difficult to interpret.</Note>
      <Note tone="bad" align="right" x={104} y={382} w={220} mark="Unclear endpoint:">The green zone extends beyond the target, making completion unclear.</Note>
      <Arrows w={W} h={D1} paths={[
        "M162 106 C186 106 200 118 200 142", "M194 136 L200 143 L207 137",
        "M176 236 C188 222 212 222 232 234", "M224 227 L233 235 L222 238",
        "M334 404 C352 392 354 368 338 344", "M336 353 L337 343 L346 348",
      ]} />

      <p className={`${phase.label} ${phase.after} absolute text-center`} style={{ left: 446, top: 36, width: 290 }}>After</p>
      <div className="absolute rounded-[14px] bg-white" style={{ left: 446, top: 158, width: 290 }}>
        <Image src={`${IMG}/linear-modal.png`} alt="The new target: a straight bar with the star at 26 of 50, two locks as checkpoints and a strip of the last seven days" width={918} height={561} className="h-auto w-full" />
      </div>
      <Leaders w={W} h={D1} lines={[
        { dot: [680, 196], d: "M680 196 H744 V102 H764" },
        { dot: [636, 234], d: "M636 234 H754 V162 H764" },
        { dot: [703, 252], d: "M703 252 H748 V426 H764" },
      ]} />
      <Note x={770} y={92} w={146} mark="Actionable subtitles" />
      <Note x={770} y={152} w={146} mark="Intermediate checkpoints:">Recognise smaller achievements along the way.</Note>
      <Note x={770} y={276} w={146} mark="Subtler colour zones:">Reduce the negative emphasis on incomplete progress.</Note>
      <Note x={770} y={416} w={146} mark="Linear progression with a clear end point" />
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
      <Image src={`${IMG}/iteration-thresholds.png`} alt="The round gauge again, now with the star at 0 in the middle, 10 and 25 marked, and the green zone ending at 50" width={635} height={602} className="absolute" style={{ left: 342, top: 164, width: 244, height: "auto" }} />
      <Leaders w={W} h={D1} lines={[
        { dot: [496, 177], d: "M496 177 H604" },
        { dot: [474, 372], d: "M474 372 V400 H326" },
      ]} />
      <Note x={612} y={167} w={220} mark="Adjusted thresholds:">The personal target of 50 stars becomes the endpoint rather than the beginning of the green zone.</Note>
      <Note align="right" x={100} y={330} w={218} mark="Neutral starting point:">Starting at 0 frames the beginning as an opportunity to make progress rather than a state of failure.</Note>
      <Note x={612} y={350} w={220} mark="Minimal development effort:">Retains the existing gauge structure, limiting the scope of changes.</Note>
    </Canvas>
  );
}

// ── Decision 2 ──────────────────────────────────────────────────────────────────────────────────────────────────
const D2 = 500;
export function RollingFinal() {
  return (
    <Canvas h={D2} label="The rolling target" caption="7-day activity strip and micro-animation to explain how the rolling weekly targets work">
      <div className="absolute shadow-[0_12px_32px_-16px_rgba(0,0,0,0.25)]" style={{ left: 224, top: 48, width: 480, borderRadius: 25 }}>
        <PrototypeVideo />
      </div>
      <Note align="right" x={32} y={218} w={176} mark="Animated rolling window:">Visualise days entering and leaving the seven-day window.</Note>
      <Note x={720} y={120} w={176} mark="Remove the overusage zone:">But retain the underlying overusage mechanics.</Note>
      <Note x={720} y={226} w={176} mark="7-day activity strip:">showing the days that are part of the rolling window and stars earned each day.</Note>
      <Note align="center" x={354} y={404} w={220} mark="Lifetime stars badge:">Reassure students that earned stars are never lost.</Note>
    </Canvas>
  );
}

export function RollingIteration() {
  return (
    <Canvas h={D2} label="Iteration 1" caption="Displaying current day and using percentage indicators">
      <Verdict y={44} w={580}>Students cannot anticipate which stars will stop counting, and the day indicator may imply a fixed weekly cycle rather than a rolling target.</Verdict>
      <div className="absolute rounded-[16px] bg-white" style={{ left: 264, top: 188, width: 400 }}>
        <Image src={`${IMG}/iteration-day-percentage.png`} alt="A progress bar labelled Day 4 on the left and 35% on the right, with the star at 30 and a current streak card below" width={1068} height={609} className="h-auto w-full" />
      </div>
      <Note align="right" x={56} y={284} w={188} mark="Displays the current day alongside target progress." />
      <Note x={684} y={284} w={200} mark="Percentage indicator:">Helps students gauge how close they are to completing their target at a glance.</Note>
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
            <Fit w={400} h={292} className="mt-4">
              <div className="relative" style={{ width: 400, height: 292 }} role="img" aria-label={`Stars earned from day 1 to day 8: ${l.days.join(", ")}. ${l.result}.`}>
                <div className="absolute rounded-[10px] border-2 border-dashed border-[#0088ff]" style={{ left: 4, top: 0, width: COL * 7 + 8, height: 196 }} />
                {l.days.map((n, i) => (
                  <div key={i} className="absolute flex flex-col items-center justify-end" style={{ left: 8 + i * COL, top: 8, width: COL, height: 176 }}>
                    <span className={`font-body text-[16px] font-semibold leading-[20px] ${n ? "text-black" : "text-[#6f7887]"}`}>{n}</span>
                    <span className={n ? "mt-1 w-[31px] rounded-[5px] bg-[#0088ff]" : "mt-1 w-[31px] rounded-full bg-[#d9dde3]"} style={{ height: n ? n * 2.3 : 3 }} />
                    <span className="mt-3 font-body text-[14px] font-semibold leading-[18px] text-black">D{i + 1}</span>
                  </div>
                ))}
                <p className="absolute text-center font-body text-[14px] font-semibold leading-[18px] text-[#0072d6]" style={{ left: 4, top: 206, width: COL * 7 + 8 }}>Initial 7-day window</p>
                <svg aria-hidden className="absolute inset-0" width={400} height={292} fill="none" stroke={l.color} strokeWidth={2} strokeDasharray="4 4">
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

// Two crops of the finished dialog (Figma keeps only the parts the notes are about).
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
    <Canvas h={500} label="Rewarding consistency" caption="Weekly streaks and rewards encourage consistent learning">
      <Crop x={48} y={48} w={332} from={0} to={0.192} alt="Dialog header: You’ve done great work today! Come back tomorrow to earn more stars." />
      <Note x={400} y={60} w={230} mark="Positive completion state:">Celebrates daily practice and encourages repeat visits</Note>
      <Crop x={264} y={176} w={400} from={0.414} to={1} alt="Stars earned on each of the last seven days, the collection chest, and current and longest streaks" />
      <Note align="right" x={48} y={188} w={200} mark="Daily stars earned:">Make daily efforts visible to encourage repeat practice throughout the week.</Note>
      <Note x={684} y={286} w={200} mark="Longest streak:">Encourage healthy self-competition by motivating students to beat their personal best.</Note>
      <Note x={430} y={392} w={230} mark="Weekly streaks:">Reward consistent practice while allowing students to take rest days.</Note>
    </Canvas>
  );
}
