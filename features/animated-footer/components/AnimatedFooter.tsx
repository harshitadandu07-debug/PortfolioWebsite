"use client";

import { useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import "../styles/animated-footer.css";
import styles from "../styles/classes";
import { ALL_SPRITE_SRCS, LAYOUTS, PET_IMAGE, PET_TIMING, STACK_BELOW, type PupAnimation } from "../utils/animationConfig";
import DogCharacter from "./DogCharacter";
import PortfolioCharacter from "./PortfolioCharacter";
import ContactNote from "./ContactNote";

export type AnimatedFooterProps = {
  className?: string;
  /** Kept for callers; the contact note is always white, for the blue footer. */
  tone?: "dark" | "light";
  /** Scale the scene down so it is never taller than this many px (e.g. to fit a short screen). */
  maxHeight?: number;
  /** Reports the scene's rendered height in px, so a host can size the space around it. */
  onHeightChange?: (height: number) => void;
  /** Whether the scene can be seen (e.g. the footer has been opened). The puppy gets up a moment after this turns true. */
  visible?: boolean;
};

const WAKE_AFTER = 2.2; // seconds after the scene is opened before the puppy gets up

/**
 * A short contact note with my email, and beside it me on my beanbag with a coffee and my puppy. The puppy is asleep when
 * the footer opens and gets up a couple of seconds later. The scene is drawn in a fixed design space and scaled to fit its container.
 */
export default function AnimatedFooter({ className, tone = "dark", maxHeight, onHeightChange, visible = true }: AnimatedFooterProps) {
  const box = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(0);
  const [loaded, setLoaded] = useState(false);
  const reduced = useReducedMotion() ?? false;
  const [pup, setPup] = useState<PupAnimation>("sleep");

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => setWidth(entry.contentRect.width));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // Every frame is decoded before the scene appears, so no animation ever waits on the network.
  useEffect(() => {
    let cancelled = false;
    Promise.all(
      ALL_SPRITE_SRCS.map(
        (src) =>
          new Promise<void>((resolve) => {
            const img = new window.Image();
            img.onload = img.onerror = () => resolve();
            img.src = src;
          }),
      ),
    ).then(() => !cancelled && setLoaded(true));
    return () => {
      cancelled = true;
    };
  }, []);

  const ready = loaded && width > 0;
  const SCENE = width > 0 && width < STACK_BELOW ? LAYOUTS.stacked : LAYOUTS.wide;
  const k = width > 0 ? Math.min(width / SCENE.w, maxHeight ? maxHeight / SCENE.h : Infinity, 1) : 1;
  const sceneHeight = SCENE.h * k;

  // The first time the scene is opened, the puppy gets up after a moment. With reduced motion it is simply awake.
  const woken = useRef(false);
  useEffect(() => {
    if (!ready || !visible || woken.current) return;
    woken.current = true;
    let fired = false;
    const timer = window.setTimeout(() => {
      fired = true;
      setPup(reduced ? "awake" : "wake");
    }, reduced ? 0 : WAKE_AFTER * 1000);
    return () => {
      window.clearTimeout(timer);
      if (!fired) woken.current = false; // closed before it got up: it gets up next time instead
    };
  }, [ready, visible, reduced]);

  // Once the puppy is up, she pets it every so often (not with reduced motion: then the scene stays still).
  const [petOn, setPetting] = useState(false);
  const petting = petOn && pup === "awake" && !reduced && visible;
  useEffect(() => {
    if (pup !== "awake" || reduced || !visible) return;
    const timers: number[] = [];
    const cycle = (delay: number) => {
      timers.push(
        window.setTimeout(() => {
          setPetting(true);
          timers.push(window.setTimeout(() => setPetting(false), PET_TIMING.hold));
          cycle(PET_TIMING.every);
        }, delay),
      );
    };
    cycle(PET_TIMING.firstAfter);
    return () => {
      timers.forEach((t) => window.clearTimeout(t));
      setPetting(false);
    };
  }, [pup, reduced, visible]);

  useEffect(() => {
    if (ready) onHeightChange?.(sceneHeight);
  }, [ready, sceneHeight, onHeightChange]);

  return (
    <section className={`${styles.root} ${className ?? ""}`} aria-label="Contact" data-tone={tone}>
      <div ref={box} className={styles.sceneBox} style={{ height: ready ? sceneHeight : 0, maxWidth: SCENE.w, opacity: ready ? 1 : 0, transition: "opacity 0.5s ease" }}>
        <div className={styles.stage} style={{ width: SCENE.w, height: SCENE.h, transform: `scale(${k})`, left: Math.max(0, (width - SCENE.w * k) / 2) }}>
          <div className={styles.abs} style={{ left: SCENE.card.left, top: SCENE.card.top, transform: `scale(${SCENE.card.scale})`, transformOrigin: "0 0" }}>
            <ContactNote width={SCENE.card.w / SCENE.card.scale} height={SCENE.card.h / SCENE.card.scale} />
          </div>
          <div className={`${styles.abs} ${styles.noPointer}`} style={{ left: SCENE.girl.left, top: SCENE.girl.top, opacity: petting ? 0 : 1 }}>
            <PortfolioCharacter animation="idle" scale={SCENE.scale} />
          </div>
          {/* The puppy sits against her beanbag, so it is drawn in front of it. */}
          <div className={`${styles.abs} ${styles.noPointer}`} style={{ left: SCENE.pup.left, top: SCENE.pup.top, opacity: petting ? 0 : 1 }}>
            <DogCharacter animation={pup} scale={SCENE.scale} onComplete={() => pup === "wake" && setPup("awake")} />
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element -- preloaded sprite, swapped instantly like the others */}
          <img
            src={PET_IMAGE.src}
            alt=""
            draggable={false}
            className={`${styles.abs} ${styles.noPointer}`}
            style={{ left: SCENE.pet.left, top: SCENE.pet.top, width: SCENE.pet.w, height: SCENE.pet.h, opacity: petting ? 1 : 0 }}
          />
        </div>
      </div>
    </section>
  );
}
