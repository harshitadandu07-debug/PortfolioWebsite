import { GIRL_CANVAS, PUP_CANVAS, type GirlFrame, type PupFrame } from "./spriteManifest";

// Everything tunable about the footer scene lives here: sprite sequences and the layout.
// Coordinates are in "design pixels"; the scene is scaled to fit its container (see AnimatedFooter).

export const ASSET_BASE = "/animations/footer";

// ---------------------------------------------------------------------------------------------------------
// Sprite sequences
// ---------------------------------------------------------------------------------------------------------
export type SpriteFrame = { src: string; ms: number };
export type SpriteSequence = { frames: SpriteFrame[]; loop: boolean };

const girl = (f: GirlFrame, ms: number): SpriteFrame => ({ src: `${ASSET_BASE}/character/${f}.png`, ms });


export type GirlAnimation = "idle";

const seq = (loop: boolean, frames: [GirlFrame, number][]): SpriteSequence => ({ loop, frames: frames.map(([f, ms]) => girl(f, ms)) });

/**
 * The girl, on her beanbag with a coffee and her laptop. The five drawings play like a flip-book: clean cuts with
 * long holds, in the order the moment happens. She looks up, sends a heart, lifts the mug, sips with her eyes closed
 * while the steam rises, and lowers it with a happy sigh.
 */
export const GIRL_ANIMATIONS: Record<GirlAnimation, SpriteSequence> = {
  idle: seq(true, [
    ["look", 2800], ["sip", 450], ["steam", 1900], ["sip", 350], ["smile", 1500],
    ["look", 3000], ["heart", 1700], ["look", 2200], ["sip", 450], ["steam", 2100], ["smile", 1300],
  ]),
};

const pup = (f: PupFrame, ms: number): SpriteFrame => ({ src: `${ASSET_BASE}/dog/${f}.png`, ms });
const pseq = (loop: boolean, frames: [PupFrame, number][]): SpriteSequence => ({ loop, frames: frames.map(([f, ms]) => pup(f, ms)) });

export type PupAnimation = "sleep" | "wake" | "awake";
/**
 * The puppy beside her beanbag. It is lying still, asleep, when the footer opens (`sleep`, a single held frame), gets
 * up a couple of seconds later (`wake`), and then stays up (`awake`): looking up at her, and now and then wagging with
 * its tongue out.
 */
export const PUP_ANIMATIONS: Record<PupAnimation, SpriteSequence> = {
  sleep: pseq(true, [["pup-0", 10000]]),
  wake: pseq(false, [["pup-2", 260], ["pup-3", 260], ["pup-4", 280], ["pup-5", 320], ["pup-6", 300]]),
  awake: pseq(true, [
    ["pup-7", 2600], ["pup-9", 600], ["pup-10", 500], ["pup-11", 900], ["pup-10", 500], ["pup-9", 700],
    ["pup-8", 2400], ["pup-6", 1800], ["pup-7", 2000], ["pup-11", 1100], ["pup-10", 600], ["pup-8", 2200],
  ]),
};

/** Total playing time of a sequence in seconds. */
export const sequenceSeconds = (s: SpriteSequence) => s.frames.reduce((t, f) => t + f.ms, 0) / 1000;

/** Every image the scene uses, for preloading. */
export const ALL_SPRITE_SRCS: string[] = [
  ...new Set([...Object.values(GIRL_ANIMATIONS), ...Object.values(PUP_ANIMATIONS)].flatMap((s) => s.frames.map((f) => f.src))),
];

// ---------------------------------------------------------------------------------------------------------
// Layout
// ---------------------------------------------------------------------------------------------------------

const SCALE = 1.12; // design px per canvas unit, for both the girl and the puppy
const GAP = 36; // design px between the puppy's canvas and hers

/** The scene: the puppy on the left, then a little space, then the girl on her beanbag. Both stand on one floor line. */
export const SCENE = (() => {
  const pupW = PUP_CANVAS.w * SCALE;
  const girlW = GIRL_CANVAS.w * SCALE;
  const girlH = GIRL_CANVAS.h * SCALE;
  const floor = girlH; // her canvas bottom is the floor
  return {
    w: pupW + GAP + girlW,
    h: girlH,
    scale: SCALE,
    pup: { left: 0, top: floor - 4 * SCALE - PUP_CANVAS.h * SCALE },
    girl: { left: pupW + GAP, top: 0 },
  };
})();
