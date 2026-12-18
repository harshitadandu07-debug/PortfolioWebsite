import { GIRL_CANVAS, PUP_CANVAS, type GirlFrame, type PupFrame } from "./spriteManifest";

// Everything tunable about the footer scene lives here: sprite sequences and the layout.
// Coordinates are in "design pixels"; the scene is scaled to fit its container (see AnimatedFooter).

export const ASSET_BASE = "/animations/footer";
export const CONTACT_EMAIL = "hdandu07@gmail.com";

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

/**
 * Now and then, once the puppy is up, she reaches over and pats it. The girl ("look") and the puppy ("pup-7") are the
 * same drawings in the same places; only her arm is added, drawn over them (`pat-1` hand down on its head, `pat-2`
 * lifted), so the pat is those two arm frames alternating. The arm frames are 708x510 image pixels with the puppy's
 * canvas at (0, 200) and hers at (276, 0).
 */
export const PAT = {
  arm: [`${ASSET_BASE}/pat-1.png`, `${ASSET_BASE}/pat-2.png`],
  girl: `${ASSET_BASE}/character/look.png`,
  pup: `${ASSET_BASE}/dog/pup-7.png`,
  size: { w: 708, h: 510 },
  girlAt: { x: 276, y: 0, w: 432, h: 510 },
  pupAt: { x: 0, y: 200, w: 369, h: 303 },
};
export const PAT_TIMING = { firstAfter: 4000, hold: 3600, every: 15000, stroke: 380 };

/** Total playing time of a sequence in seconds. */
export const sequenceSeconds = (s: SpriteSequence) => s.frames.reduce((t, f) => t + f.ms, 0) / 1000;

/** Every image the scene uses, for preloading. */
export const ALL_SPRITE_SRCS: string[] = [
  ...new Set([...Object.values(GIRL_ANIMATIONS), ...Object.values(PUP_ANIMATIONS)].flatMap((s) => s.frames.map((f) => f.src))),
  ...PAT.arm,
];

// ---------------------------------------------------------------------------------------------------------
// Layout
// ---------------------------------------------------------------------------------------------------------

const SCALE = 1.12; // design px per canvas unit, for both the girl and the puppy
const GAP = -62; // design px between the puppy's canvas and hers (negative: its canvas has room to the right of the sitting pup)
const CARD_SCALE = 0.74; // the contact note is laid out at 480x400 and shown at this size
const CARD = { w: 480 * CARD_SCALE, h: 400 * CARD_SCALE, scale: CARD_SCALE };

export type SceneLayout = {
  name: "wide" | "stacked";
  w: number;
  h: number;
  scale: number;
  card: { left: number; top: number; w: number; h: number; scale: number };
  pup: { left: number; top: number };
  girl: { left: number; top: number };
  pat: { left: number; top: number; px: number };
};

function build(name: SceneLayout["name"]): SceneLayout {
  const pupW = PUP_CANVAS.w * SCALE;
  const girlW = GIRL_CANVAS.w * SCALE;
  const girlH = GIRL_CANVAS.h * SCALE;
  const pairW = pupW + GAP + girlW;
  // The pair stands on one floor line: her canvas bottom.
  const pair = (left: number, top: number) => ({
    pup: { left, top: top + girlH - 4 * SCALE - PUP_CANVAS.h * SCALE },
    girl: { left: left + pupW + GAP, top },
    // The pat frames: design px per image pixel is 0.6 canvas units x SCALE, origin at the puppy's left and her top.
    pat: { left, top, px: 0.6 * SCALE },
  });
  if (name === "wide") {
    // The contact note on the left, the puppy and the girl to its right, their feet level with the card's bottom.
    const pairLeft = CARD.w + 56;
    const h = Math.max(CARD.h + 20, girlH);
    return { name, w: pairLeft + pairW, h, scale: SCALE, card: { left: 10, top: (h - CARD.h) / 2, ...CARD }, ...pair(pairLeft, h - girlH) };
  }
  // Narrow screens: the contact note on top, the pair centred below it.
  const w = Math.max(CARD.w + 20, pairW);
  const top = CARD.h + 40;
  return { name, w, h: top + girlH, scale: SCALE, card: { left: (w - CARD.w) / 2, top: 6, ...CARD }, ...pair((w - pairW) / 2, top) };
}

export const LAYOUTS = { wide: build("wide"), stacked: build("stacked") } as const;
/** Container width in px below which the stacked layout is used. */
export const STACK_BELOW = 640;
