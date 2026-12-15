"use client";

import { animate, useAnimationFrame, useMotionValue, type MotionValue } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";
import type { PostcardPhase } from "../components/PostcardForm";
import { DOG_ROAM, GIRL_ANIMATIONS, TIMING, noseForSrc, sequenceSeconds, watchFrame, type DogRoamKind, type DogAnimation, type GirlAnimation, type SceneLayout, type SpriteFrame } from "../utils/animationConfig";
import type { MessagePayload, SubmitMessage } from "../utils/mockSubmit";
import { DOG_CANVAS, DOG_NOSE } from "../utils/spriteManifest";

/** The explicit states of the experience. Exactly one is active at a time. */
export type Phase =
  | "IDLE"
  | "COMPOSING"
  | "SUBMITTING"
  | "POSTCARD_FOLDING"
  | "AIRPLANE_FLYING"
  | "DOG_CATCHING"
  | "DOG_RUNNING"
  | "CHARACTER_NOTICING"
  | "LETTER_HANDOFF"
  | "PETTING"
  | "DELIVERY_COMPLETE"
  | "RESETTING";

type DogState = { mode: DogAnimation | "hidden"; flipped: boolean };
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
const EASE_IN = [0.55, 0, 0.8, 0.4] as const;
const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));

/**
 * Runs the whole delivery as one coordinated timeline. A single async function walks the states in order; the
 * dog, the girl, the postcard and the paper are all driven from it, so nothing is timed separately. Starting a
 * new run (or unmounting) cancels the current one.
 */
export function useDeliverySequence({ layout, submit, reducedMotion }: Options) {
  const [phase, setPhase] = useState<Phase>("IDLE");
  const [girlAnim, setGirlAnim] = useState<GirlAnimation>("idle");
  // Until the section is opened the dog is asleep (see `greet`).
  const [dog, setDogState] = useState<DogState>({ mode: reducedMotion ? "idle" : "sleep", flipped: false });
  const dogMode = useRef<DogState["mode"]>(reducedMotion ? "idle" : "sleep");
  const setDog = useCallback((d: DogState) => {
    dogMode.current = d.mode;
    setDogState(d);
  }, []);
  const dogEl = useRef<HTMLDivElement>(null); // the dog's box on screen, to work out where its eyes should point
  const watching = useRef(false); // the eyes are following the cursor
  const lastPointer = useRef({ x: 0, y: 0, t: 0 });
  const [postcard, setPostcard] = useState<PostcardPhase>("open");
  const [paperVisible, setPaperVisible] = useState(false);
  const [confirmation, setConfirmation] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [formKey, setFormKey] = useState(0);

  // Continuous values that drive the scene (design px unless noted).
  const dogX = useMotionValue(layout.dog.restX);
  const dogHop = useMotionValue(0); // jump offset; negative is up
  const dogY = useMotionValue(0); // hop + the little bob of the run
  const dogSquash = useMotionValue(1); // vertical squash and stretch, from the feet
  const dogLean = useMotionValue(0); // degrees, leaning into the run
  const dogOpacity = useMotionValue(1);
  const gait = useMotionValue(1); // multiplies run-frame durations: bigger = slower steps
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
  const running = useRef(false);
  const girlDone = useRef<(() => void) | null>(null);
  const carrying = useRef(false);
  const heading = useRef(1); // which way the dog is running: 1 right, -1 left
  const coffee = useRef(false); // she is sipping her coffee, laptop set aside
  const asleep = useRef(!reducedMotion); // the dog is asleep (at the start, and at her feet after a delivery)
  const nose = useRef<readonly [number, number]>(DOG_NOSE["sit-1"]);
  const carrySide = useRef(1); // which side of the mouth the airplane's body hangs on (1 = in front of a right-facing dog)
  const roamStep = useRef<Promise<void> | null>(null); // the dog's current wander, so a delivery can wait for it to finish
  const dogMove = useRef<{ stop: () => void } | null>(null); // the dog's current run, so a new message can cancel it
  const moveDog = useCallback(
    (to: number, options: { duration: number; ease: readonly [number, number, number, number] }) => {
      dogMove.current?.stop();
      const controls = animate(dogX, to, { duration: options.duration, ease: [...options.ease] });
      dogMove.current = controls;
      return controls;
    },
    [dogX],
  );
  useEffect(() => {
    layoutRef.current = layout;
    if (!running.current) dogX.set(layout.dog.restX); // not mid-delivery: keep the dog at its post
  }, [layout, dogX]);
  useEffect(
    () => () => {
      runId.current += 1; // leaving the page cancels any delivery in progress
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
  const onDogFrame = useCallback((_i: number, frame: SpriteFrame) => {
    nose.current = noseForSrc(frame.src);
  }, []);

  // Where the dog's mouth is, in design px, for a dog standing at `x` in a pose whose nose is `n`.
  // The mouth opening sits about 22px behind and 30px below the nose in sprite pixels (measured on every frame).
  const mouth = (x: number, n: readonly [number, number], y = 0) => {
    const L = layoutRef.current;
    const s = L.dog.scale;
    return { x: x + (n[0] - 22 - DOG_CANVAS.centerX) * s, y: L.dog.feetY - DOG_CANVAS.baseline * s + (n[1] + 30) * s + y };
  };
  // The airplane is carried by its nose, like a stick: the body sticks out in front of the muzzle, a little above it.
  const carrySize = () => {
    const L = layoutRef.current;
    return { w: L.plane.w * 0.6, h: L.plane.h * 0.6 };
  };
  const held = (m: { x: number; y: number }) => {
    const c = carrySize();
    return { x: m.x + carrySide.current * c.w * 0.4, y: m.y - c.h * 0.05 };
  };
  // On the catch the paper's centre eases from where the airplane ended onto the mouth (offset shrinks 1 -> 0).
  const carryOffset = useRef({ x: 0, y: 0, k: 0 });

  // Every frame: the run's stride follows the dog's real speed (so feet never skate), it bobs and leans into
  // the run, and a carried envelope stays in its mouth.
  useAnimationFrame(() => {
    const L = layoutRef.current;
    const v = Math.abs(dogX.getVelocity());
    const moving = clamp(v / 160, 0, 1);
    gait.set(clamp(TIMING.gaitSpeed / Math.max(v, 70), 0.7, 3.2));
    dogLean.set(heading.current * clamp(v / 800, 0, 1) * 2.4);
    const bob = -Math.abs(Math.sin((dogX.get() * Math.PI) / (95 * L.dog.scale * 2))) * 4 * L.dog.scale * moving;
    dogY.set(dogHop.get() + bob);
    if (carrying.current) {
      const p = held(mouth(dogX.get(), nose.current, dogY.get()));
      const o = carryOffset.current;
      paper.cx.set(p.x + o.x * o.k);
      paper.cy.set(p.y + o.y * o.k);
    }
  });

  // While `watching`, the dog lies with its head up and its eyes follow the cursor.
  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      lastPointer.current = { x: e.clientX, y: e.clientY, t: Date.now() };
      look();
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- `look` only reads refs
  }, []);
  function look() {
    const el = dogEl.current;
    if (!watching.current || !el) return;
    const r = el.getBoundingClientRect();
    const hx = r.left + r.width * 0.62; // the head, in the lying frames
    const hy = r.top + r.height * 0.3;
    const { x, y } = lastPointer.current;
    const mode = watchFrame((x - hx) / (r.width * 0.3), (y - hy) / (r.height * 0.3));
    if (dogMode.current !== mode) setDog({ mode, flipped: false });
  }
  // Keeps the eyes on the cursor for a few seconds after it last moved (or until a delivery starts).
  const watchCursor = async (minSeconds: number, maxSeconds: number) => {
    watching.current = true;
    setDog({ mode: "watch-4", flipped: false });
    look();
    const t0 = Date.now();
    while (!running.current) {
      const spent = (Date.now() - t0) / 1000;
      const still = (Date.now() - lastPointer.current.t) / 1000;
      if (spent > maxSeconds || (spent > minSeconds && still > 3.5)) break;
      await new Promise<void>((r) => window.setTimeout(r, 200));
    }
    watching.current = false;
  };

  // The section has just been opened: the dog slowly opens its eyes, lifts its head and watches the cursor for a
  // while before it gets up and goes about its business.
  const greet = useCallback(async () => {
    if (!asleep.current || running.current) return;
    const id = ++runId.current;
    running.current = true;
    try {
      setDog({ mode: "rouse", flipped: false });
      await wait(2.1, id);
      asleep.current = false;
      watching.current = true;
      setDog({ mode: "watch-4", flipped: false });
      const t0 = Date.now();
      look();
      for (;;) {
        await wait(0.2, id);
        const spent = (Date.now() - t0) / 1000;
        const still = (Date.now() - lastPointer.current.t) / 1000;
        if (spent > 14 || (spent > 3.5 && still > 3.5)) break;
      }
      watching.current = false;
      setDog({ mode: "lie", flipped: false }); // lifts itself up...
      await wait(0.22, id);
      setDog({ mode: "idle", flipped: false });
      quietSince.current = Date.now() - 6000;
      running.current = false;
    } catch (e) {
      watching.current = false;
      if (e !== CANCELLED) throw e;
    }
  }, [wait, setDog]);

  const quietSince = useRef(0); // when the last delivery ended, so the coffee does not follow straight after the letter
  useEffect(() => {
    quietSince.current = Date.now();
  }, []);

  // While nobody is sending anything the dog is not parked: every few seconds it does something different (trots
  // or dashes to another spot, scratches, looks about, naps, hops). A delivery waits for the step in progress and
  // never cuts into it; naps end early the moment a message is sent.
  useEffect(() => {
    if (reducedMotion) return;
    let stopped = false;
    let previous: DogRoamKind | null = null;
    const sleep = (ms: number) => new Promise<void>((r) => window.setTimeout(r, ms));
    const pause = (min: number, max: number) => sleep((min + Math.random() * (max - min)) * 1000);
    // Waits, but gives up early when a delivery starts.
    const idle = async (seconds: number) => {
      for (let t = 0; t < seconds * 1000 && !running.current; t += 120) await sleep(120);
    };
    const pick = (): DogRoamKind => {
      const options = DOG_ROAM.filter((o) => o.kind !== previous);
      let r = Math.random() * options.reduce((n, o) => n + o.weight, 0);
      for (const o of options) if ((r -= o.weight) <= 0) return o.kind;
      return options[0].kind;
    };
    const goTo = async (kind: "trot" | "sprint") => {
      const L = layoutRef.current;
      const [lo, hi] = L.dog.roam;
      const from = dogX.get();
      let to = from;
      for (let i = 0; i < 6 && Math.abs(to - from) < 70 * L.dog.scale; i++) to = lo + Math.random() * (hi - lo);
      if (Math.abs(to - from) < 30 * L.dog.scale) return;
      const dir = to > from ? 1 : -1;
      heading.current = dir;
      setDog({ mode: "stand", flipped: dir < 0 }); // gets up first...
      await pause(0.2, 0.4);
      setDog({ mode: "run", flipped: dir < 0 });
      const speed = kind === "sprint" ? 330 + Math.random() * 90 : 120 + Math.random() * 50; // ...then trots, or dashes
      await moveDog(to, { duration: clamp(Math.abs(to - from) / speed, 0.6, 2.6), ease: kind === "sprint" ? [0.3, 0.05, 0.5, 1] : [0.45, 0, 0.3, 1] });
      heading.current = 1;
      setDog({ mode: "stand", flipped: false });
      await pause(0.4, 0.9);
    };
    const step = async () => {
      const kind = pick();
      previous = kind;
      if (kind === "trot" || kind === "sprint") await goTo(kind);
      else if (kind === "watch") {
        setDog({ mode: "lie", flipped: false });
        await idle(0.3);
        await watchCursor(2.5, 9);
        setDog({ mode: "lie", flipped: false }); // lifts itself up again
        await sleep(220);
      }
      else if (kind === "scratch") {
        setDog({ mode: "paw", flipped: false });
        await idle(1.3);
      } else if (kind === "look") {
        setDog({ mode: "stand", flipped: false });
        await idle(0.9 + Math.random() * 0.8);
        setDog({ mode: "look", flipped: false });
        await idle(0.8 + Math.random() * 1.2);
      } else if (kind === "nap") {
        setDog({ mode: "lie", flipped: false });
        await idle(1.6);
        setDog({ mode: "sleep", flipped: false });
        await idle(3 + Math.random() * 4);
        setDog({ mode: "wake", flipped: false });
        await sleep(1300);
      } else if (kind === "hop") {
        const hop = 22 * layoutRef.current.dog.scale;
        setDog({ mode: "crouch", flipped: false });
        await sleep(260);
        setDog({ mode: "jump", flipped: false });
        await animate(dogHop, -hop, { duration: 0.22, ease: EASE_OUT });
        await animate(dogHop, 0, { duration: 0.24, ease: EASE_IN });
        setDog({ mode: "crouch", flipped: false });
        await sleep(200);
      }
      setDog({ mode: "idle", flipped: false });
    };
    (async () => {
      await pause(1.5, 3);
      while (!stopped) {
        if (running.current || asleep.current) {
          await sleep(300);
          continue;
        }
        const current = step().catch(() => {});
        roamStep.current = current;
        await current;
        roamStep.current = null;
        await pause(1.8, 5.5);
      }
    })();
    return () => {
      stopped = true;
    };
  }, [reducedMotion, dogX, dogHop, moveDog]);

  // Every so often, and never straight after the letter, she reaches for her coffee, takes a sip and goes back
  // to typing. A new message cuts it short (see `send`).
  useEffect(() => {
    if (reducedMotion) return;
    let stopped = false;
    const sleep = (ms: number) => new Promise<void>((r) => window.setTimeout(r, ms));
    (async () => {
      await sleep(14000 + Math.random() * 10000);
      while (!stopped) {
        if (running.current || coffee.current || Date.now() - quietSince.current < 12000) {
          await sleep(1000);
          continue;
        }
        coffee.current = true;
        setGirlAnim("coffee");
        await sleep((sequenceSeconds(GIRL_ANIMATIONS.coffee) + Math.random() * 1.2) * 1000);
        if (stopped || running.current || !coffee.current) {
          await sleep(1000);
          continue; // a message arrived and took over
        }
        coffee.current = false;
        setGirlAnim("resume");
        await sleep(sequenceSeconds(GIRL_ANIMATIONS.resume) * 1000 + 100);
        if (!running.current) setGirlAnim("idle");
        await sleep(16000 + Math.random() * 22000); // a different gap every time
      }
    })();
    return () => {
      stopped = true;
    };
  }, [reducedMotion]);

  const send = useCallback(
    async (payload: MessagePayload) => {
      const id = ++runId.current;
      const wasBusy = running.current; // a reset (the dog trotting home) was still in progress
      running.current = true;
      const L = layoutRef.current;
      if (wasBusy) {
        // a dog still trotting home from the last message stops where it is
        dogMove.current?.stop();
        heading.current = 1;
        setDog({ mode: "idle", flipped: false });
      }
      girlDone.current = null;
      if (asleep.current && !wasBusy) {
        watching.current = false;
        setDog({ mode: "wake", flipped: false }); // not yet greeted: wakes up first
      }
      asleep.current = false;
      if (coffee.current) {
        coffee.current = false;
        setGirlAnim("resume"); // she puts the coffee down and goes back to her laptop...
        window.setTimeout(() => runId.current === id && setGirlAnim("idle"), sequenceSeconds(GIRL_ANIMATIONS.resume) * 1000 + 100);
      } else setGirlAnim("idle"); // ...she is at her laptop...
      dogOpacity.set(1); // ...and the dog carries on from wherever it happens to be
      dogHop.set(0);
      dogSquash.set(1);
      try {
        setError(null);
        setPhase("SUBMITTING");
        try {
          await submit(payload);
        } catch {
          alive(id);
          setError("Couldn’t send that. Please try again.");
          setPhase("COMPOSING");
          running.current = false;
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

        // The dog finishes whatever it was doing, then watches the letter.
        await roamStep.current;
        alive(id);

        // ...and folds into a paper airplane that turns toward the dog's catching spot and lifts off.
        const hopH = 30 * L.dog.scale * 1.6; // how high the dog jumps for the catch
        const lead = 26 * L.dog.scale; // the dog is still moving forward as it jumps, so it takes off this far short of the catch
        const mouthTop = mouth(L.dog.catchX, DOG_NOSE["leap"], -hopH); // where the mouth is at the top of the jump
        const start = { x: paper.cx.get(), y: paper.cy.get() - 30 * L.girl.scale };
        const flip = mouthTop.x < start.x ? -1 : 1; // the airplane is drawn pointing right: mirror it to fly left
        carrySide.current = -flip; // it arrives nose-first, so its body hangs out behind the nose
        const target = held(mouthTop);
        const ctrl = { x: start.x + (target.x - start.x) * 0.5, y: Math.min(start.y, target.y) - 70 * L.girl.scale };
        const angleAt = (t: number) => {
          const dx = flip * (2 * (1 - t) * (ctrl.x - start.x) + 2 * t * (target.x - ctrl.x));
          const dy = 2 * (1 - t) * (ctrl.y - start.y) + 2 * t * (target.y - ctrl.y);
          return (Math.atan2(dy, dx) * 180) / Math.PI; // measured in the mirrored space, where the airplane points right
        };
        const carry = carrySize();
        paper.flip.set(flip);
        setDog({ mode: "look", flipped: false }); // the dog lifts its head to follow it
        await Promise.all([
          animate(paper.w, L.plane.w, { duration: TIMING.foldToPlane, ease: EASE_IN_OUT }),
          animate(paper.h, L.plane.h, { duration: TIMING.foldToPlane, ease: EASE_IN_OUT }),
          animate(paper.morph, 1, { duration: TIMING.foldToPlane, ease: EASE_IN_OUT }),
          animate(paper.cy, start.y, { duration: TIMING.foldToPlane, ease: EASE_OUT }),
          animate(paper.rotate, angleAt(0), { type: "spring", stiffness: 120, damping: 11, mass: 0.8 }), // settles with a little overshoot
        ]);
        alive(id);

        // 2. The airplane glides a long arc toward the catching spot, wobbling gently. The dog sees it go and sprints
        //    after it, so that it arrives just as the airplane does: it crouches, then jumps, and the catch is at the top.
        setPhase("AIRPLANE_FLYING");
        const t0 = performance.now();
        const sinceLaunch = () => (performance.now() - t0) / 1000;
        const dogPrep = (async () => {
          await wait(TIMING.notice, id);
          const from = dogX.get();
          const takeOff = L.dog.catchX - lead;
          const dir = takeOff >= from ? 1 : -1;
          heading.current = dir;
          if (Math.abs(takeOff - from) > 12 * L.dog.scale) {
            setDog({ mode: "run", flipped: dir < 0 });
            const arrive = TIMING.flight - TIMING.crouchBefore - 0.05; // seconds after launch
            await moveDog(takeOff, { duration: clamp(arrive - sinceLaunch(), 0.4, 2), ease: [0.3, 0.05, 0.55, 1] });
            alive(id);
          }
          heading.current = 1;
          setDog({ mode: "stand", flipped: false });
          await wait(Math.max(0, TIMING.flight - TIMING.crouchBefore - sinceLaunch()), id);
          setDog({ mode: "crouch", flipped: false });
          await animate(dogSquash, 0.96, { duration: TIMING.crouchBefore - TIMING.jumpBefore, ease: EASE_OUT });
          setDog({ mode: "jump", flipped: false });
          await Promise.all([
            moveDog(L.dog.catchX, { duration: TIMING.jumpBefore, ease: EASE_OUT }),
            animate(dogHop, -hopH, { duration: TIMING.jumpBefore, ease: [0.15, 0.7, 0.35, 1] }),
            animate(dogSquash, [0.96, 1.04, 1], { duration: TIMING.jumpBefore, ease: "easeOut" }),
          ]);
        })();
        await animate(0, 1, {
          duration: TIMING.flight,
          ease: [0.42, 0.02, 0.22, 1], // a gentle start, a long glide, a soft arrival
          onUpdate: (t) => {
            const fade = 1 - t; // wobble dies away as it settles toward the dog
            const shrink = 1 - 0.4 * (t * t * (3 - 2 * t)); // it arrives at the size it is carried at
            paper.w.set(L.plane.w * shrink);
            paper.h.set(L.plane.h * shrink);
            paper.cx.set((1 - t) ** 2 * start.x + 2 * (1 - t) * t * ctrl.x + t ** 2 * target.x);
            paper.cy.set((1 - t) ** 2 * start.y + 2 * (1 - t) * t * ctrl.y + t ** 2 * target.y + Math.sin(t * Math.PI * 2 * 2.4) * 4 * fade);
            paper.rotate.set(angleAt(t) + Math.sin(t * Math.PI * 2 * 1.6) * 6 * fade);
          },
        });
        alive(id);
        paper.w.set(carry.w);
        paper.h.set(carry.h);
        await dogPrep.catch((e) => {
          if (e !== CANCELLED) throw e;
        });
        alive(id);

        // 3. The dog catches it at the top of its jump and lands with it in its mouth. It stays an airplane.
        setPhase("DOG_CATCHING");
        setDog({ mode: "catch", flipped: false });
        nose.current = DOG_NOSE["leap"];
        const heldNow = held(mouth(dogX.get(), nose.current, dogY.get()));
        carryOffset.current = { x: paper.cx.get() - heldNow.x, y: paper.cy.get() - heldNow.y, k: 1 };
        carrying.current = true; // from here the airplane follows the dog's mouth, frame by frame
        await Promise.all([
          animate(paper.rotate, 12, { duration: TIMING.catchMorph, ease: EASE_IN_OUT }), // tail up, nose in the jaws
          animate(carryOffset.current.k, 0, { duration: TIMING.catchMorph, ease: EASE_IN_OUT, onUpdate: (k) => (carryOffset.current.k = k) }),
          animate(dogHop, 0, { duration: 0.34, ease: EASE_IN }),
          wait(0.17, id).then(() => setDog({ mode: "crouch", flipped: false })), // lands softly, with the airplane in its mouth
        ]);
        alive(id);
        await wait(TIMING.catchHold, id);

        // 4. The dog runs across to the girl, in front of the postcard: it speeds up, then eases to a stop.
        setPhase("DOG_RUNNING");
        heading.current = 1;
        setDog({ mode: "run", flipped: false });
        // She hears it coming: the laptop is lifted, moved to her side, and her hands come to rest.
        const settling = (async () => {
          await wait(0.35, id);
          await playGirl("settle");
        })();
        const distance = L.dog.stopX - dogX.get();
        const runTime = clamp((distance / TIMING.runSpeed) * 1.22, 0.9, 2.6);
        await moveDog(L.dog.stopX, { duration: runTime, ease: [0.5, 0, 0.18, 1] });
        alive(id);
        setPhase("CHARACTER_NOTICING");
        nose.current = DOG_NOSE["stand"];
        setDog({ mode: "stand", flipped: false }); // plants its feet and looks up at her, the letter still in its mouth
        await Promise.all([animate(dogLean, 0, { duration: 0.2 }), settling]);
        alive(id);

        // 5. Hand-off: she looks down and reaches out to the dog's mouth. She takes the letter and lifts it, and her next
        //    frame has the envelope in her hand, so the paper hands over to the sprite.
        setPhase("LETTER_HANDOFF");
        const take = playGirl("take");
        await wait(0.78, id);
        carrying.current = false;
        const from = { x: paper.cx.get(), y: paper.cy.get(), w: paper.w.get(), h: paper.h.get(), r: paper.rotate.get() };
        const inHand = { x: L.girl.left + 112 * L.girl.scale, y: L.girl.top + 124 * L.girl.scale }; // her hands round the mug
        await animate(0, 1, {
          duration: 0.3,
          ease: EASE_OUT,
          onUpdate: (t) => {
            paper.cx.set(from.x + (inHand.x - from.x) * t);
            paper.cy.set(from.y + (inHand.y - from.y) * t - Math.sin(t * Math.PI) * 6 * L.girl.scale);
            paper.w.set(from.w + (L.envelope.w - from.w) * t); // her fingers close round it as it comes in...
            paper.h.set(from.h + (L.envelope.h - from.h) * t);
            paper.rotate.set(from.r * (1 - t));
            paper.opacity.set(t < 0.55 ? 1 : 1 - (t - 0.55) / 0.45); // ...and the envelope in her hand takes its place
          },
        });
        alive(id);
        setPaperVisible(false);
        setDog({ mode: "sit", flipped: false });
        await take;
        await playGirl("receive"); // ...she opens it and reads
        alive(id);

        // 6. She puts the letter away and pets the dog, which lifts a paw.
        setPhase("PETTING");
        setDog({ mode: "paw", flipped: false });
        await playGirl("pet");
        alive(id);

        // 7. Delivered. She carries on typing while the dog lies down at her feet and falls asleep. (The coffee comes
        //    later, whenever it comes: see the effect above.)
        setPhase("DELIVERY_COMPLETE");
        asleep.current = true;
        setDog({ mode: "lie", flipped: false });
        await playGirl("workback");
        alive(id);
        setGirlAnim("idle");
        await wait(0.8, id);
        setDog({ mode: "sleep", flipped: false });
        await wait(TIMING.confirmDelay, id);
        setConfirmation(true);
        quietSince.current = Date.now();
        running.current = false;
      } catch (e) {
        if (e !== CANCELLED) throw e;
      }
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps -- motion values are stable; the rest is read through refs
    [submit, reducedMotion, wait],
  );

  const reset = useCallback(async () => {
    const id = ++runId.current;
    running.current = true;
    carrying.current = false;
    girlDone.current = null;
    dogMove.current?.stop();
    setPhase("RESETTING");
    setConfirmation(false);
    setPaperVisible(false);
    setError(null);
    setFormKey((k) => k + 1);
    setPostcard("opening");
    const L = layoutRef.current;
    try {
      // The coffee goes down and the laptop comes back onto her knees, while the dog is already at its post.
      if (coffee.current) {
        coffee.current = false;
        void playGirl("resume").then(() => runId.current === id && setGirlAnim("idle"));
      } else setGirlAnim("idle");
      const wasAsleep = asleep.current;
      asleep.current = false;
      if (wasAsleep) setDog({ mode: "wake", flipped: false }); // the dog wakes up beside her...
      else {
        dogX.set(L.dog.restX);
        setDog({ mode: "idle", flipped: false });
      }
      // ...while the postcard is already back and ready to use: the form never waits for either of them.
      await wait(0.5, id);
      setPostcard("open");
      setPhase("IDLE");
      if (wasAsleep) {
        await wait(0.45, id);
        heading.current = -1;
        setDog({ mode: "run", flipped: true });
        await moveDog(L.dog.restX, { duration: TIMING.runBack, ease: [0.5, 0, 0.2, 1] });
        alive(id);
        setDog({ mode: "stand", flipped: false });
        await Promise.all([animate(dogLean, 0, { duration: 0.2 }), wait(0.22, id)]);
        heading.current = 1;
        setDog({ mode: "idle", flipped: false });
      }
      running.current = false;
    } catch (e) {
      if (e !== CANCELLED) throw e;
    }
  }, [dogX, dogLean, wait, moveDog]);

  const noteTyping = useCallback(() => setPhase((p) => (p === "IDLE" ? "COMPOSING" : p)), []);

  return {
    phase,
    busy: phase !== "IDLE" && phase !== "COMPOSING",
    girlAnim,
    dog,
    postcard,
    paperVisible,
    confirmation,
    error,
    formKey,
    dogEl,
    greet,
    dogX,
    dogY,
    dogSquash,
    dogLean,
    dogOpacity,
    gait,
    paper,
    send,
    reset,
    noteTyping,
    onGirlComplete,
    onDogFrame,
  };
}
