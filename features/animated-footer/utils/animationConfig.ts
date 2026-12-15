import { GIRL_CANVAS, PUP_CANVAS, type GirlFrame, type PupFrame } from "./spriteManifest";

// Everything tunable about the delivery animation lives here: sprite sequences, timings and the two layouts.
// Coordinates are in "design pixels"; the scene is scaled to fit its container (see AnimatedFooter).

export const ASSET_BASE = "/animations/footer";
export const ACCENT = "#FB5233";
export const OWNER_EMAIL = "hdandu07@gmail.com";
export const DEFAULT_SUBJECT = "A little note for you";

// ---------------------------------------------------------------------------------------------------------
// Sprite sequences
// ---------------------------------------------------------------------------------------------------------
export type SpriteFrame = { src: string; ms: number };
export type SpriteSequence = { frames: SpriteFrame[]; loop: boolean };

const girl = (f: GirlFrame, ms: number): SpriteFrame => ({ src: `${ASSET_BASE}/character/${f}.png`, ms });


export type GirlAnimation = "idle" | "settle" | "take" | "receive" | "pet" | "workback" | "coffee" | "resume";

const seq = (loop: boolean, frames: [GirlFrame, number][]): SpriteSequence => ({ loop, frames: frames.map(([f, ms]) => girl(f, ms)) });

/**
 * The girl, on her beanbag with a coffee and her laptop. The five drawings play like a flip-book: clean cuts
 * with long holds, in the order the moment happens. She looks up, lifts the mug, sips with her eyes closed while
 * the steam rises, lowers it with a happy sigh, and every other round sends a little heart.
 * When the dog arrives she looks up (`settle`, `take`), and the letter makes her smile and send a heart (`receive`).
 */
export const GIRL_ANIMATIONS: Record<GirlAnimation, SpriteSequence> = {
  idle: seq(true, [
    ["look", 2800], ["sip", 450], ["steam", 1900], ["sip", 350], ["smile", 1500],
    ["look", 3000], ["heart", 1700], ["look", 2200], ["sip", 450], ["steam", 2100], ["smile", 1300],
  ]),
  settle: seq(false, [["look", 500]]),
  take: seq(false, [["look", 1600]]),
  receive: seq(false, [["smile", 900], ["heart", 2000]]),
  pet: seq(false, [["heart", 700]]),
  workback: seq(false, [["look", 500]]),
  // A sip of coffee. The last frame stays up.
  coffee: seq(false, [["sip", 450], ["steam", 1900], ["sip", 350], ["smile", 1400]]),
  resume: seq(false, [["look", 300]]),
};

const pup = (f: PupFrame, ms: number): SpriteFrame => ({ src: `${ASSET_BASE}/dog/${f}.png`, ms });
const pseq = (loop: boolean, frames: [PupFrame, number][]): SpriteSequence => ({ loop, frames: frames.map(([f, ms]) => pup(f, ms)) });

export type PupAnimation = "sleep" | "wake" | "watch" | "happy" | "doze";
/**
 * The puppy beside her beanbag. It sleeps (`sleep`) until a message is sent; then it wakes and sits up (`wake`),
 * watches the airplane come in (`watch`), wags with its tongue out when she gets it (`happy`), and after a while
 * curls up again (`doze`).
 */
export const PUP_ANIMATIONS: Record<PupAnimation, SpriteSequence> = {
  sleep: pseq(true, [["pup-0", 1900], ["pup-1", 1700]]),
  wake: pseq(false, [["pup-2", 260], ["pup-3", 260], ["pup-4", 280], ["pup-5", 320], ["pup-6", 260]]),
  watch: pseq(true, [["pup-7", 700], ["pup-8", 600], ["pup-6", 500]]),
  happy: pseq(true, [["pup-9", 500], ["pup-10", 450], ["pup-11", 800], ["pup-10", 450], ["pup-9", 600], ["pup-11", 700]]),
  doze: pseq(false, [["pup-7", 600], ["pup-5", 450], ["pup-4", 450], ["pup-3", 600], ["pup-2", 800]]),
};

/** Total playing time of a sequence in seconds. */
export const sequenceSeconds = (s: SpriteSequence) => s.frames.reduce((t, f) => t + f.ms, 0) / 1000;

/** Every image the scene uses, for preloading. */
export const ALL_SPRITE_SRCS: string[] = [
  ...new Set([...Object.values(GIRL_ANIMATIONS), ...Object.values(PUP_ANIMATIONS)].flatMap((s) => s.frames.map((f) => f.src))),
  `${ASSET_BASE}/postcard/envelope-front.png`,
];

// ---------------------------------------------------------------------------------------------------------
// Timings (seconds unless noted)
// ---------------------------------------------------------------------------------------------------------
export const TIMING = {
  closeCard: 0.62, // form fades and the card slides into the envelope (CSS: .card[data-phase=closing])
  anticipate: 0.16, // the closed postcard takes a small breath before it folds
  squeeze: 0.38, // closed card squeezes into a letter
  foldToPlane: 0.6, // letter -> paper airplane
  flight: 1.7, // the airplane's glide over to her (scaled up a little in the hook for the longer trip)
  confirmDelay: 0.4,
} as const;

// ---------------------------------------------------------------------------------------------------------
// Layouts
// ---------------------------------------------------------------------------------------------------------

/**
 * Geometry of the postcard art in its own units (see animated-footer.module.css): the card's size and where the
 * closed postcard (the envelope plus the tab of the card that sticks out of it) sits. The airplane starts there.
 */
export const POSTCARD_GEOMETRY = {
  desktop: { base: 1536, height: 1234, paper: { left: 35, top: 562, width: 1469 } },
  mobile: { base: 760, height: 1080, paper: { left: 17, top: 474, width: 727 } },
} as const;

export type SceneLayout = {
  name: "desktop" | "mobile";
  w: number;
  h: number;
  postcard: { x: number; y: number; w: number; h: number; unit: number };
  /** The closed postcard (envelope + tab), in design px: where the paper starts. */
  closed: { x: number; y: number; w: number; h: number };
  girl: { scale: number; left: number; top: number };
  /** The puppy, on the floor just left of her shoes. */
  pup: { scale: number; left: number; top: number };
  /** Size of the paper airplane, in design px. */
  plane: { w: number; h: number };
};

function build(name: SceneLayout["name"], w: number, h: number, pc: { x: number; y: number; w: number }, girlScale: number, girlAnchorX: number, bagBottom: number): SceneLayout {
  const geo = POSTCARD_GEOMETRY[name];
  const unit = pc.w / geo.base;
  const top = bagBottom - GIRL_CANVAS.anchor.y * girlScale;
  const girlLeft = girlAnchorX - GIRL_CANVAS.anchor.x * girlScale; // the beanbag corner stays where the layout puts it, however wide the sprite canvas is
  return {
    name,
    w,
    h,
    postcard: { ...pc, h: geo.height * unit, unit },
    closed: { x: pc.x + geo.paper.left * unit, y: pc.y + geo.paper.top * unit, w: geo.paper.width * unit, h: (geo.height - geo.paper.top) * unit },
    girl: { scale: girlScale, left: girlLeft, top },
    pup: { scale: girlScale, left: girlLeft - PUP_CANVAS.w * girlScale * 0.55, top: top + (GIRL_CANVAS.h - 4) * girlScale - PUP_CANVAS.h * girlScale },
    plane: { w: 118 * girlScale, h: 70 * girlScale },
  };
}

export const LAYOUTS: Record<SceneLayout["name"], SceneLayout> = {
  // The postcard in the centre, the girl on her beanbag to the right with the puppy at her feet. The airplane glides
  // from the postcard to her.
  desktop: build("desktop", 1400, 640, { x: 290, y: 28, w: 640 }, 1.12, 1368, 600),
  // Stacked: postcard on top, the puppy (left) and the girl (right) share the area below it.
  mobile: build("mobile", 420, 860, { x: 10, y: 0, w: 400 }, 0.9, 389, 832),
};

export const MOBILE_BREAKPOINT = 980; // container width in px below which the stacked layout is used

