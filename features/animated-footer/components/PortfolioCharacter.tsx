"use client";

import { GIRL_ANIMATIONS, type GirlAnimation } from "../utils/animationConfig";
import { GIRL_CANVAS } from "../utils/spriteManifest";
import SpriteAnimator from "./SpriteAnimator";

type Props = {
  animation: GirlAnimation;
  /** Design px per sprite pixel. */
  scale: number;
  onComplete?: () => void;
};

/**
 * The girl on her beanbag, in line art. Every frame is aligned on the beanbag. Frames switch at once rather than
 * cross-fading: each is a separate drawing with her head and hair in a slightly different place, so a cross-fade
 * shows two faces at once and her face smudges into the hair halfway through.
 */
export default function PortfolioCharacter({ animation, scale, onComplete }: Props) {
  return (
    <SpriteAnimator
      sequence={GIRL_ANIMATIONS[animation]}
      animationKey={animation}
      width={GIRL_CANVAS.w * scale}
      height={GIRL_CANVAS.h * scale}
      onComplete={onComplete}
    />
  );
}
