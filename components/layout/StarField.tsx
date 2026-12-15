"use client";

import { useEffect, useRef } from "react";

type Star = { x: number; y: number; r: number; base: number; amp: number; speed: number; phase: number };
type Streak = { x: number; y: number; born: number; life: number; len: number };

const DENSITY = 1 / 7000; // stars per px² of the footer
const CONSTELLATIONS = 4; // small groups of stars joined by faint lines
const STREAK_EVERY: [number, number] = [5, 11]; // seconds between shooting stars (random in this range)

// Deterministic randomness, so the sky does not reshuffle every time the footer resizes.
function rng(seed: number) {
  return () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };
}

/**
 * A quiet night sky for the blue footer: small white stars that twinkle slowly, a few faint constellations, and
 * now and then a soft shooting star. It fills its parent and ignores the pointer. `active` pauses it (one still
 * frame stays up); with reduced motion it is always still.
 */
export default function StarField({ active = true, className }: { active?: boolean; className?: string }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const activeRef = useRef(active);
  const wake = useRef<() => void>(() => {});
  useEffect(() => {
    activeRef.current = active;
    if (active) wake.current();
  }, [active]);

  useEffect(() => {
    const el = canvas.current;
    const ctx = el?.getContext("2d");
    if (!el || !ctx) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 0;
    let h = 0;
    let stars: Star[] = [];
    let lines: [Star, Star][] = [];
    let streak: Streak | null = null;
    let nextStreak = 0;
    let raf = 0;
    let running = false;

    const build = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = el.clientWidth;
      h = el.clientHeight;
      el.width = Math.round(w * dpr);
      el.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const rand = rng(7);
      // Stars are spread over a fixed 2400px-wide sky and cropped, so widening the window reveals more sky rather than moving them.
      const sky = Math.max(w, 2400);
      const count = Math.round(sky * h * DENSITY);
      const all: Star[] = Array.from({ length: count }, () => {
        const big = rand() < 0.08;
        return {
          x: rand() * sky - (sky - w) / 2,
          y: rand() * h,
          r: big ? 1.1 + rand() * 0.6 : 0.4 + rand() * 0.6,
          base: big ? 0.65 : 0.2 + rand() * 0.4,
          amp: 0.15 + rand() * 0.35,
          speed: 0.4 + rand() * 1.1,
          phase: rand() * Math.PI * 2,
        };
      });
      stars = all.filter((s) => s.x >= -4 && s.x <= w + 4);
      // Constellations: a short chain of nearby stars, each joined to its nearest unused neighbour.
      lines = [];
      for (let c = 0; c < CONSTELLATIONS && stars.length > 12; c++) {
        let at = stars[Math.floor(rand() * stars.length)];
        const used = new Set([at]);
        const size = 4 + Math.floor(rand() * 3);
        for (let i = 1; i < size; i++) {
          let best: Star | null = null;
          let bestD = Infinity;
          for (const s of stars) {
            if (used.has(s)) continue;
            const d = Math.hypot(s.x - at.x, s.y - at.y);
            if (d > 28 && d < 150 && d < bestD) [best, bestD] = [s, d];
          }
          if (!best) break;
          best.base = Math.max(best.base, 0.6);
          best.r = Math.max(best.r, 1);
          lines.push([at, best]);
          used.add(best);
          at = best;
        }
      }
    };

    const draw = (t: number) => {
      ctx.clearRect(0, 0, w, h);
      const sec = t / 1000;
      ctx.strokeStyle = "rgba(255,255,255,0.14)";
      ctx.lineWidth = 0.75;
      ctx.beginPath();
      for (const [a, b] of lines) {
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
      }
      ctx.stroke();
      for (const s of stars) {
        const tw = still ? 0 : Math.sin(sec * s.speed + s.phase);
        ctx.globalAlpha = Math.min(1, Math.max(0.05, s.base + tw * s.amp * s.base));
        ctx.fillStyle = "#fff";
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      if (still) return;
      // A shooting star: a short, faint streak sliding down to the right, fading in and out.
      if (!streak && sec > nextStreak) {
        streak = { x: Math.random() * w * 0.8, y: Math.random() * h * 0.5, born: sec, life: 1.1, len: 90 + Math.random() * 70 };
        nextStreak = sec + STREAK_EVERY[0] + Math.random() * (STREAK_EVERY[1] - STREAK_EVERY[0]);
      }
      if (streak) {
        const p = (sec - streak.born) / streak.life;
        if (p >= 1) streak = null;
        else {
          const dx = Math.cos(0.45);
          const dy = Math.sin(0.45);
          const head = { x: streak.x + dx * p * 260, y: streak.y + dy * p * 260 };
          const g = ctx.createLinearGradient(head.x - dx * streak.len, head.y - dy * streak.len, head.x, head.y);
          const a = Math.sin(p * Math.PI) * 0.5;
          g.addColorStop(0, "rgba(255,255,255,0)");
          g.addColorStop(1, `rgba(255,255,255,${a})`);
          ctx.strokeStyle = g;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(head.x - dx * streak.len, head.y - dy * streak.len);
          ctx.lineTo(head.x, head.y);
          ctx.stroke();
        }
      }
    };

    const loop = (t: number) => {
      draw(t);
      if (activeRef.current && !document.hidden) raf = requestAnimationFrame(loop);
      else running = false;
    };
    const start = () => {
      if (running || still) return;
      running = true;
      nextStreak = performance.now() / 1000 + 2;
      raf = requestAnimationFrame(loop);
    };
    wake.current = start;

    build();
    draw(performance.now());
    if (activeRef.current) start();
    const ro = new ResizeObserver(() => {
      build();
      draw(performance.now());
    });
    ro.observe(el);
    const onVisible = () => !document.hidden && activeRef.current && start();
    document.addEventListener("visibilitychange", onVisible);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      document.removeEventListener("visibilitychange", onVisible);
      wake.current = () => {};
    };
  }, []);

  return <canvas ref={canvas} aria-hidden className={className} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none" }} />;
}
