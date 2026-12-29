"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import { createPortal } from "react-dom";

const BLACK = "#000000";
const SIZE = 6; // one fine brush, no size options
const MIXED = "conic-gradient(#FB5233, #ffb800, #2fae6b, #2f7bff, #b04bff, #FB5233)";

const iconButton =
  "ht-drawing-action flex h-[30px] w-[30px] shrink-0 items-center justify-center rounded-full text-[#1f1f1f] transition-colors hover:bg-black/5 disabled:pointer-events-none disabled:opacity-30";

type Pt = { x: number; y: number; w: number };
type Stroke = { color: string; pts: Pt[] };

// Paints a stroke as a chain of smoothed segments whose width follows the pointer's speed, like a loaded brush.
function paint(ctx: CanvasRenderingContext2D, stroke: Stroke, from = 0) {
  const { pts, color } = stroke;
  ctx.strokeStyle = color;
  ctx.fillStyle = color;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  if (pts.length === 1) {
    ctx.beginPath();
    ctx.arc(pts[0].x, pts[0].y, pts[0].w / 2, 0, Math.PI * 2);
    ctx.fill();
    return;
  }
  for (let i = Math.max(1, from); i < pts.length; i++) {
    const a = pts[i - 1];
    const b = pts[i];
    const m0 = i > 1 ? { x: (pts[i - 2].x + a.x) / 2, y: (pts[i - 2].y + a.y) / 2 } : a;
    const m1 = { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
    ctx.lineWidth = (a.w + b.w) / 2;
    ctx.beginPath();
    ctx.moveTo(m0.x, m0.y);
    ctx.quadraticCurveTo(a.x, a.y, m1.x, m1.y);
    ctx.stroke();
  }
}

function PlusCursor({ pos }: { pos: { x: number; y: number } | null }) {
  if (!pos) return null;
  // The centre of the plus sits exactly on the pointer. A white outline keeps it visible over any colour.
  return (
    <svg
      aria-hidden
      width="24"
      height="24"
      viewBox="-12 -12 24 24"
      className="pointer-events-none fixed left-0 top-0 z-[71]"
      style={{ transform: `translate(${pos.x - 12}px, ${pos.y - 12}px)` }}
    >
      <path d="M0 -8 V8 M-8 0 H8" stroke="#fff" strokeWidth="5" strokeLinecap="round" />
      <path d="M0 -8 V8 M-8 0 H8" stroke="#000" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

function toolbarTop() {
  const workTop = document.getElementById("work")?.getBoundingClientRect().top;
  if (window.innerWidth < 768 || workTop === undefined || workTop < 160) return undefined;
  // Keep the floating controls in the clear space immediately before Select Work.
  return Math.min(workTop - 82, window.innerHeight - 84);
}

function DrawingLayer({ onDone }: { onDone: () => void }) {
  const root = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const strokes = useRef<Stroke[]>([]);
  const current = useRef<Stroke | null>(null);
  const last = useRef<{ x: number; y: number; t: number; w: number } | null>(null);
  const [ink] = useState(() => document.documentElement.getAttribute("data-home-theme") === "dark" ? "#ececf0" : BLACK);
  const [color, setColor] = useState<string>(ink);
  const [mixed, setMixed] = useState("#2f7bff"); // the last colour picked from the mixed swatch
  const [usingMixed, setUsingMixed] = useState(false);
  const size = SIZE;
  const [pos, setPos] = useState<{ x: number; y: number } | null>(null);
  const [hint, setHint] = useState(true);
  const [count, setCount] = useState(0); // number of strokes, so Undo/Clear know when they are available
  const [leaving, setLeaving] = useState(false);
  const [toolbarY, setToolbarY] = useState(toolbarTop);
  useEffect(() => {
    const position = () => setToolbarY(toolbarTop());
    position();
    window.addEventListener("resize", position);
    window.addEventListener("scroll", position, { passive: true });
    return () => {
      window.removeEventListener("resize", position);
      window.removeEventListener("scroll", position);
    };
  }, []);

  // The nav remains interactive while the drawing canvas is open. Let its own links handle navigation.
  useEffect(() => {
    const closeForNav = (event: MouseEvent) => {
      if (event.target instanceof Element && event.target.closest(".ht-nav a") && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey) onDone();
    };
    document.addEventListener("click", closeForNav, true);
    return () => document.removeEventListener("click", closeForNav, true);
  }, [onDone]);

  const redraw = useCallback(() => {
    const c = canvas.current;
    const ctx = c?.getContext("2d");
    if (!c || !ctx) return;
    ctx.clearRect(0, 0, c.width, c.height);
    for (const s of strokes.current) paint(ctx, s);
  }, []);

  const fit = useCallback(() => {
    const c = canvas.current;
    if (!c) return;
    const dpr = window.devicePixelRatio || 1;
    c.width = Math.round(window.innerWidth * dpr);
    c.height = Math.round(window.innerHeight * dpr);
    c.getContext("2d")?.setTransform(dpr, 0, 0, dpr, 0, 0);
    redraw();
  }, [redraw]);

  useEffect(() => {
    fit();
    window.addEventListener("resize", fit);
    return () => window.removeEventListener("resize", fit);
  }, [fit]);

  // Touch gestures draw instead of scrolling the page behind. A wheel scroll leaves drawing mode (see below).
  useEffect(() => {
    const el = canvas.current;
    if (!el) return;
    const stop = (e: Event) => {
      e.stopPropagation();
      if (e.cancelable) e.preventDefault();
    };
    const opts = { passive: false } as const;
    const events = ["touchstart", "touchmove", "touchend"] as const;
    events.forEach((n) => el.addEventListener(n, stop, opts));
    return () => events.forEach((n) => el.removeEventListener(n, stop));
  }, []);

  const undo = useCallback(() => {
    strokes.current.pop();
    setCount(strokes.current.length);
    redraw();
  }, [redraw]);
  const clear = useCallback(() => {
    strokes.current = [];
    setCount(0);
    redraw();
  }, [redraw]);

  const finish = useCallback(() => {
    setLeaving(true);
    window.setTimeout(onDone, 380);
  }, [onDone]);

  useEffect(() => {
    const el = root.current;
    el?.addEventListener("wheel", finish, { passive: true });
    return () => el?.removeEventListener("wheel", finish);
  }, [finish]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") finish();
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "z") {
        e.preventDefault();
        undo();
      }
    };
    window.addEventListener("keydown", onKey);
    const t = window.setTimeout(() => setHint(false), 4200);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.clearTimeout(t);
    };
  }, [finish, undo]);

  const down = (e: React.PointerEvent<HTMLCanvasElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    setHint(false);
    const w = e.pointerType === "pen" && e.pressure > 0 ? size * (0.5 + e.pressure) : size;
    current.current = { color, pts: [{ x: e.clientX, y: e.clientY, w }] };
    last.current = { x: e.clientX, y: e.clientY, t: performance.now(), w };
    strokes.current.push(current.current);
    const ctx = canvas.current?.getContext("2d");
    if (ctx) paint(ctx, current.current);
    setCount(strokes.current.length);
  };
  const move = (e: React.PointerEvent<HTMLCanvasElement>) => {
    setPos({ x: e.clientX, y: e.clientY });
    const s = current.current;
    const prev = last.current;
    if (!s || !prev) return;
    const now = performance.now();
    const d = Math.hypot(e.clientX - prev.x, e.clientY - prev.y);
    if (d < 1.5) return;
    const speed = d / Math.max(1, now - prev.t); // px per ms
    const target = e.pointerType === "pen" && e.pressure > 0 ? size * (0.5 + e.pressure) : size * Math.min(1.15, Math.max(0.45, 1.2 - speed * 0.35));
    const w = prev.w + (target - prev.w) * 0.35; // eased, so the stroke swells and thins smoothly
    s.pts.push({ x: e.clientX, y: e.clientY, w });
    last.current = { x: e.clientX, y: e.clientY, t: now, w };
    const ctx = canvas.current?.getContext("2d");
    if (ctx) paint(ctx, s, s.pts.length - 1);
  };
  const up = () => {
    current.current = null;
    last.current = null;
  };

  return (
    <div
      ref={root}
      className="ht-drawing fixed inset-0 z-[70] transition-opacity duration-[380ms]"
      style={{ opacity: leaving ? 0 : 1 }}
      role="dialog"
      aria-label="Drawing mode"
    >
      <canvas
        ref={canvas}
        className="absolute inset-0 h-full w-full touch-none"
        style={{ cursor: "none" }}
        onPointerDown={down}
        onPointerMove={move}
        onPointerUp={up}
        onPointerCancel={up}
        onPointerLeave={() => setPos(null)}
      />
      <PlusCursor pos={pos} />

      <p
        className="pointer-events-none absolute left-1/2 top-[88px] w-max max-w-[calc(100vw-48px)] -translate-x-1/2 rounded-full bg-[#1f1f1f] text-center px-[18px] py-[9px] font-body text-[15px] text-white transition-opacity duration-500"
        style={{ opacity: hint ? 0.92 : 0 }}
      >
        Go on, draw something. <span className="pointer-coarse:hidden">Esc when you&rsquo;re done.</span><span className="hidden pointer-coarse:inline">Tap Done when you&rsquo;re done.</span>
      </p>

      <div style={{ top: toolbarY, bottom: toolbarY === undefined ? 28 : "auto" }} className="ht-drawing-toolbar absolute left-1/2 flex max-w-[calc(100vw-24px)] -translate-x-1/2 items-center gap-[14px] overflow-x-auto rounded-full max-sm:w-max max-sm:flex-wrap max-sm:justify-center max-sm:gap-y-[10px] max-sm:rounded-[28px] bg-cream px-[16px] py-[10px] shadow-[0_10px_40px_rgba(0,0,0,0.18)]">
        <div className="flex items-center gap-[8px]" role="radiogroup" aria-label="Paint color">
          <button
            type="button"
            role="radio"
            aria-checked={!usingMixed}
            aria-label={ink === BLACK ? "Black" : "Light ink"}
            onClick={() => {
              setUsingMixed(false);
              setColor(ink);
            }}
            className="h-[26px] w-[26px] shrink-0 rounded-full transition-transform hover:scale-110"
            style={{ background: ink, boxShadow: !usingMixed ? `0 0 0 3px var(--cream), 0 0 0 5px ${ink}` : "none" }}
          />
          <label
            role="radio"
            aria-checked={usingMixed}
            aria-label="Pick a color"
            title="Pick a color"
            className="relative h-[26px] w-[26px] shrink-0 cursor-pointer rounded-full transition-transform hover:scale-110"
            style={{ background: MIXED, boxShadow: usingMixed ? `0 0 0 3px var(--cream), 0 0 0 5px ${mixed}` : "inset 0 0 0 1px rgba(0,0,0,0.08)" }}
          >
            <input
              type="color"
              value={mixed}
              onChange={(e) => {
                setMixed(e.target.value);
                setColor(e.target.value);
                setUsingMixed(true);
              }}
              onClick={() => {
                setUsingMixed(true);
                setColor(mixed);
              }}
              className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
            />
          </label>
        </div>
        <span className="ht-drawing-divider h-[22px] w-px shrink-0 bg-black/10" />
        <button type="button" onClick={undo} disabled={!count} aria-label="Undo" title="Undo" className={iconButton}>
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
            <path d="M6.5 3.5 3 7l3.5 3.5" />
            <path d="M3 7h6.5a4.5 4.5 0 0 1 0 9H7" />
          </svg>
        </button>
        <button type="button" onClick={clear} disabled={!count} aria-label="Clear" title="Clear" className={iconButton}>
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
            <path d="M3 5h12" />
            <path d="M7 5V3.5h4V5" />
            <path d="M4.5 5l.7 9.5a1 1 0 0 0 1 .9h5.6a1 1 0 0 0 1-.9L13.5 5" />
            <path d="M7.5 8v4.5M10.5 8v4.5" />
          </svg>
        </button>
        <Link href="/play" className="ht-drawing-action shrink-0 max-sm:order-last max-sm:w-full max-sm:text-center whitespace-nowrap rounded-full border border-[#1f1f1f] px-[16px] py-[6px] font-body text-[15px] font-medium text-[#1f1f1f] transition-colors hover:bg-black/5">
          Explore my garden
        </Link>
        <button type="button" onClick={finish} className="ht-on-brand shrink-0 rounded-full bg-brand px-[16px] py-[7px] font-body text-[15px] font-medium text-white">
          Done
        </button>
      </div>
    </div>
  );
}

// The pot of brushes in the hero. Picking it up turns the whole screen into a canvas that visitors can paint on.
export default function PaintBrushes({ className = "", style }: { className?: string; style?: CSSProperties }) {
  const [drawing, setDrawing] = useState(false);
  const done = useCallback(() => setDrawing(false), []);
  return (
    <>
      <button
        type="button"
        aria-label="Pick up a paintbrush and draw on the page"
        onClick={() => setDrawing(true)}
        className={`${className} group block h-[160px] w-[100px] cursor-pointer transition-transform duration-300 hover:scale-[1.05]`}
        style={style}
      >
        <Image src="/images/home/hero/paintbrush.png" alt="" width={456} height={731} priority draggable={false} className="h-full w-full drop-shadow-[0_4px_4px_rgba(0,0,0,0.25)]" />
      </button>
      {drawing && createPortal(<DrawingLayer onDone={done} />, document.body)}
    </>
  );
}
