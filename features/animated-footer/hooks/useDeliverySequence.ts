"use client";

import { animate, useMotionValue, type MotionValue } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";
import type { PostcardPhase } from "../components/PostcardForm";
import { TIMING, type GirlAnimation, type PupAnimation, type SceneLayout } from "../utils/animationConfig";
import type { MessagePayload, SubmitMessage } from "../utils/mockSubmit";

/** The explicit states of the experience. Exactly one is active at a time. */
export type Phase = "IDLE" | "COMPOSING" | "SUBMITTING" | "POSTCARD_FOLDING" | "AIRPLANE_FLYING" | "LETTER_ARRIVING" | "DELIVERY_COMPLETE" | "RESETTING";

export type PaperMotion = {
  cx: MotionValue<number>;
  cy: MotionValue<number>;
  w: MotionValue<number>;
  h: MotionValue<number>;
  rotate: MotionValue<number>;
  morph: MotionValue<number>;
  /** 1 faces right, -1 faces left (the airplane is drawn pointing right). */
  flip: MotionValue<number>;
  opacity: MotionValue<number>;
};

type Options = { layout: SceneLayout; submit: SubmitMessage; reducedMotion: boolean };

const CANCELLED = Symbol("cancelled");
const EASE_IN_OUT = [0.6, 0, 0.35, 1] as const;
const EASE_OUT = [0.2, 0.7, 0.25, 1] as const;

/**
 * Runs the whole delivery as one coordinated timeline: the postcard folds into a paper airplane, which glides over
 * to the girl on her beanbag; she looks up, and when it reaches her hands she smiles and sends a heart. The puppy
 * asleep at her feet wakes up to watch it come in, wags when she gets it, and later curls up again. A single
 * async function walks the states in order. Starting a new run (or unmounting) cancels the current one.
 */
export function useDeliverySequence({ layout, submit, reducedMotion }: Options) {
  const [phase, setPhase] = useState<Phase>("IDLE");
  const [girlAnim, setGirlAnim] = useState<GirlAnimation>("idle");
  const [pupAnim, setPupState] = useState<PupAnimation>("sleep");
  const pupNow = useRef<PupAnimation>("sleep");
  const setPupAnim = useCallback((a: PupAnimation) => {
    pupNow.current = a;
    setPupState(a);
  }, []);
  const [postcard, setPostcard] = useState<PostcardPhase>("open");
  const [paperVisible, setPaperVisible] = useState(false);
  const [confirmation, setConfirmation] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [formKey, setFormKey] = useState(0);

  // Continuous values that drive the paper (design px unless noted).
  const paper: PaperMotion = {
    cx: useMotionValue(0),
    cy: useMotionValue(0),
    w: useMotionValue(0),
    h: useMotionValue(0),
    rotate: useMotionValue(0),
    morph: useMotionValue(0),
    flip: useMotionValue(1),
    opacity: useMotionValue(1),
  };

  const layoutRef = useRef(layout);
  const runId = useRef(0); // bumped to cancel the run in progress
  const girlDone = useRef<(() => void) | null>(null);
  const pupNext = useRef<PupAnimation | null>(null); // what the puppy does once its current one-off sequence ends
  const pupNap = useRef<number | undefined>(undefined);
  useEffect(() => {
    layoutRef.current = layout;
  }, [layout]);
  useEffect(
    () => () => {
      runId.current += 1; // leaving the page cancels any delivery in progress
      window.clearTimeout(pupNap.current);
    },
    [],
  );

  const wait = useCallback(
    (seconds: number, id: number) =>
      new Promise<void>((resolve, reject) => {
        window.setTimeout(() => (runId.current === id ? resolve() : reject(CANCELLED)), seconds * 1000);
      }),
    [],
  );
  const alive = (id: number) => {
    if (runId.current !== id) throw CANCELLED;
  };

  // Resolves when the girl's current (non-looping) sequence has played to its end.
  const playGirl = (anim: GirlAnimation) =>
    new Promise<void>((resolve) => {
      girlDone.current = resolve;
      setGirlAnim(anim);
    });
  const onGirlComplete = useCallback(() => {
    const done = girlDone.current;
    girlDone.current = null;
    done?.();
  }, []);

  // Plays a one-off puppy sequence, then moves on to `then`.
  const playPup = (anim: PupAnimation, then: PupAnimation) => {
    pupNext.current = then;
    setPupAnim(anim);
  };
  const onPupComplete = useCallback(() => {
    const next = pupNext.current;
    pupNext.current = null;
    if (next) setPupAnim(next);
  }, [setPupAnim]);

  const send = useCallback(
    async (payload: MessagePayload) => {
      const id = ++runId.current;
      const L = layoutRef.current;
      girlDone.current = null;
      setGirlAnim("idle");
      try {
        setError(null);
        setPhase("SUBMITTING");
        try {
          await submit(payload);
        } catch {
          alive(id);
          setError("Couldn’t send that. Please try again.");
          setPhase("COMPOSING");
          return;
        }
        alive(id);

        if (reducedMotion) {
          setPostcard("hidden");
          setConfirmation(true);
          setPhase("DELIVERY_COMPLETE");
          return;
        }

        // 1. The postcard closes: the form fades and the card slides into its envelope.
        setPhase("POSTCARD_FOLDING");
        setPostcard("closing");
        await wait(TIMING.closeCard, id);
        paper.cx.set(L.closed.x + L.closed.w / 2);
        paper.cy.set(L.closed.y + L.closed.h / 2);
        paper.w.set(L.closed.w);
        paper.h.set(L.closed.h);
        paper.rotate.set(0);
        paper.morph.set(0);
        paper.flip.set(1);
        paper.opacity.set(1);
        setPaperVisible(true); // the paper takes over exactly where the closed postcard was
        setPostcard("hidden");
        await wait(0.04, id);

        // ...takes a small breath, as if gathering itself...
        const cy0 = paper.cy.get();
        await Promise.all([
          animate(paper.w, L.closed.w * 1.035, { duration: TIMING.anticipate, ease: EASE_OUT }),
          animate(paper.h, L.closed.h * 1.035, { duration: TIMING.anticipate, ease: EASE_OUT }),
          animate(paper.cy, cy0 - 7, { duration: TIMING.anticipate, ease: EASE_OUT }),
        ]);
        alive(id);
        // ...squeezes into a letter...
        await Promise.all([
          animate(paper.w, L.closed.w * 0.56, { duration: TIMING.squeeze, ease: EASE_IN_OUT }),
          animate(paper.h, L.closed.h * 0.5, { duration: TIMING.squeeze, ease: EASE_IN_OUT }),
          animate(paper.cy, cy0 - 14, { duration: TIMING.squeeze, ease: EASE_IN_OUT }),
        ]);
        alive(id);

        // ...and folds into a paper airplane that turns toward her and lifts off.
        const target = { x: L.girl.left + 112 * L.girl.scale, y: L.girl.top + 124 * L.girl.scale }; // her hands round the mug
        const start = { x: paper.cx.get(), y: paper.cy.get() - 30 * L.girl.scale };
        const flip = target.x < start.x ? -1 : 1; // the airplane is drawn pointing right: mirror it to fly left
        const ctrl = { x: start.x + (target.x - start.x) * 0.5, y: Math.min(start.y, target.y) - 90 * L.girl.scale };
        const angleAt = (t: number) => {
          const dx = flip * (2 * (1 - t) * (ctrl.x - start.x) + 2 * t * (target.x - ctrl.x));
          const dy = 2 * (1 - t) * (ctrl.y - start.y) + 2 * t * (target.y - ctrl.y);
          return (Math.atan2(dy, dx) * 180) / Math.PI; // measured in the mirrored space, where the airplane points right
        };
        paper.flip.set(flip);
        await Promise.all([
          animate(paper.w, L.plane.w, { duration: TIMING.foldToPlane, ease: EASE_IN_OUT }),
          animate(paper.h, L.plane.h, { duration: TIMING.foldToPlane, ease: EASE_IN_OUT }),
          animate(paper.morph, 1, { duration: TIMING.foldToPlane, ease: EASE_IN_OUT }),
          animate(paper.cy, start.y, { duration: TIMING.foldToPlane, ease: EASE_OUT }),
          animate(paper.rotate, angleAt(0), { type: "spring", stiffness: 120, damping: 11, mass: 0.8 }), // settles with a little overshoot
        ]);
        alive(id);

        // 2. The airplane glides a long arc to her, wobbling gently. She looks up as it comes.
        setPhase("AIRPLANE_FLYING");
        window.clearTimeout(pupNap.current);
        if (pupNow.current !== "watch" && pupNow.current !== "happy") playPup("wake", "watch"); // the puppy wakes and watches it come in
        const flight = TIMING.flight * 1.25;
        window.setTimeout(() => runId.current === id && setGirlAnim("settle"), flight * 400);
        await animate(0, 1, {
          duration: flight,
          ease: [0.42, 0.02, 0.22, 1], // a gentle start, a long glide, a soft arrival
          onUpdate: (t) => {
            const fade = 1 - t; // the wobble dies away as it arrives
            const shrink = 1 - 0.55 * (t * t * (3 - 2 * t));
            paper.w.set(L.plane.w * shrink);
            paper.h.set(L.plane.h * shrink);
            paper.cx.set((1 - t) ** 2 * start.x + 2 * (1 - t) * t * ctrl.x + t ** 2 * target.x);
            paper.cy.set((1 - t) ** 2 * start.y + 2 * (1 - t) * t * ctrl.y + t ** 2 * target.y + Math.sin(t * Math.PI * 2 * 2.4) * 4 * fade);
            paper.rotate.set(angleAt(t) + Math.sin(t * Math.PI * 2 * 1.6) * 6 * fade);
            paper.opacity.set(t < 0.85 ? 1 : 1 - (t - 0.85) / 0.15); // it lands in her hands and is gone
          },
        });
        alive(id);
        setPaperVisible(false);

        // 3. She has it: a smile and a heart.
        setPhase("LETTER_ARRIVING");
        pupNext.current = null;
        setPupAnim("happy");
        await playGirl("receive");
        alive(id);

        // 4. Delivered. She goes back to her coffee.
        setPhase("DELIVERY_COMPLETE");
        setGirlAnim("idle");
        await wait(TIMING.confirmDelay, id);
        setConfirmation(true);
        pupNap.current = window.setTimeout(() => playPup("doze", "sleep"), 7000); // and after a while the puppy curls up again
      } catch (e) {
        if (e !== CANCELLED) throw e;
      }
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps -- motion values are stable; the rest is read through refs
    [submit, reducedMotion, wait],
  );

  const reset = useCallback(async () => {
    const id = ++runId.current;
    girlDone.current = null;
    setPhase("RESETTING");
    setConfirmation(false);
    setPaperVisible(false);
    setError(null);
    setFormKey((k) => k + 1);
    setPostcard("opening");
    setGirlAnim("idle");
    try {
      await wait(0.5, id);
      setPostcard("open");
      setPhase("IDLE");
    } catch (e) {
      if (e !== CANCELLED) throw e;
    }
  }, [wait]);

  const noteTyping = useCallback(() => setPhase((p) => (p === "IDLE" ? "COMPOSING" : p)), []);

  return {
    phase,
    busy: phase !== "IDLE" && phase !== "COMPOSING",
    girlAnim,
    pupAnim,
    onPupComplete,
    postcard,
    paperVisible,
    confirmation,
    error,
    formKey,
    paper,
    send,
    reset,
    noteTyping,
    onGirlComplete,
  };
}

