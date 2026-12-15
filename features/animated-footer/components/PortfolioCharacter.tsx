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

/** The girl on her beanbag, in line art. Every frame is aligned on the beanbag, and frames cross-fade into each other. */
export default function PortfolioCharacter({ animation, scale, onComplete }: Props) {
  return (
    <SpriteAnimator
      sequence={GIRL_ANIMATIONS[animation]}
      animationKey={animation}
      width={GIRL_CANVAS.w * scale}
      height={GIRL_CANVAS.h * scale}
      onComplete={onComplete}
      fadeMs={260}
    />
  );
}
