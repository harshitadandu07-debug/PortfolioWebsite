"use client";

import { PUP_ANIMATIONS, type PupAnimation } from "../utils/animationConfig";
import { PUP_CANVAS } from "../utils/spriteManifest";
import SpriteAnimator from "./SpriteAnimator";

type Props = {
  animation: PupAnimation;
  /** Design px per canvas unit (the same scale as the girl). */
  scale: number;
  onComplete?: () => void;
};

/** The line-art puppy beside her beanbag. Its frames share one floor line, so swapping them never moves its paws off the ground. */
export default function DogCharacter({ animation, scale, onComplete }: Props) {
  return <SpriteAnimator sequence={PUP_ANIMATIONS[animation]} animationKey={animation} width={PUP_CANVAS.w * scale} height={PUP_CANVAS.h * scale} onComplete={onComplete} />;
}
