// The girl is line art (five 432x510 frames that share one beanbag, legs and shoes). Her canvas is given in scene units, 0.6 per
// image pixel, so she is the same size the earlier girl was; the images are scaled to fit it.
export const GIRL_CANVAS = { w: 259, h: 306, anchor: { x: 255, y: 290 } } as const;

// Looking up, sipping, sipping with the steam rising, smiling with her eyes closed, and a heart.
export const GIRL_FRAMES = ["look", "sip", "steam", "smile", "heart"] as const;
export type GirlFrame = (typeof GIRL_FRAMES)[number];

// The puppy, in the same line art: twelve 369x303 frames, from curled up asleep to sitting up with its tongue out.
// Its canvas is in scene units at the same 0.6 per image pixel as the girl; its bottom edge is the floor.
export const PUP_CANVAS = { w: 221, h: 182 } as const;
export const PUP_FRAMES = ["pup-0", "pup-1", "pup-2", "pup-3", "pup-4", "pup-5", "pup-6", "pup-7", "pup-8", "pup-9", "pup-10", "pup-11"] as const;
export type PupFrame = (typeof PUP_FRAMES)[number];
