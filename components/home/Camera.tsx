"use client";

import Image from "next/image";
import Link from "next/link";
import HeroRoleAnnotation from "./HeroRoleAnnotation";
import { useEffect, useState, type CSSProperties } from "react";
import { motion, useReducedMotion } from "motion/react";

// A short shutter click, followed by the textured whir of the print rollers.
// Generated locally, played only in direct response to pressing the camera.
function playCameraSound() {
  try {
    const audio = new AudioContext();
    const t = audio.currentTime;
    const duration = 0.88;
    const sampleRate = audio.sampleRate;
    const buffer = audio.createBuffer(1, Math.ceil(duration * sampleRate), sampleRate);
    const samples = buffer.getChannelData(0);
    let smooth = 0;
    for (let i = 0; i < samples.length; i++) {
      const s = i / sampleRate;
      const noise = Math.random() * 2 - 1;
      smooth = 0.82 * smooth + 0.18 * noise;
      const click = noise * (Math.exp(-s * 160) + (s > 0.045 ? 0.5 * Math.exp(-(s - 0.045) * 115) : 0));
      const motorTime = s - 0.10;
      const envelope = motorTime > 0 ? Math.min(1, motorTime / 0.065) * Math.max(0, Math.min(1, (0.75 - motorTime) / 0.13)) : 0;
      const pulse = 0.75 + 0.25 * Math.sin(2 * Math.PI * 38 * s);
      const motor = (smooth * 0.8 + Math.sin(2 * Math.PI * (115 * s + 8 * s * s)) * 0.14 + Math.sin(2 * Math.PI * 240 * s) * 0.06) * pulse * envelope;
      samples[i] = click * 0.44 + motor * 0.22;
    }
    const source = audio.createBufferSource();
    source.buffer = buffer;
    const volume = audio.createGain();
    volume.gain.value = 0.55;
    source.connect(volume).connect(audio.destination);
    source.onended = () => { void audio.close(); };
    source.start(t);
    void audio.resume().catch(() => { void audio.close(); });
  } catch {
    // The photo still prints if the browser does not support audio.
  }
}

type Landing = { x: number; y: number; rotate: number };
type PhotoPhase = "visible" | "evaporating" | "hidden";

function PolaroidFace() {
  return (
    <span className="absolute inset-0 block rounded-[2em] bg-white">
      <span className="absolute left-[6em] top-[6em] h-[119em] w-[113em] rounded-[1em] bg-cover bg-center" style={{ backgroundImage: "url(/images/home/hero/polaroid-nyc.jpg)" }} />
      <span className="absolute inset-x-0 bottom-[1.35em] block text-center font-hand text-[10.5em] leading-[1.2] text-[#333]">Based in NYC 🗽</span>
    </span>
  );
}

// The camera and print scale together using em units. The starting position
// corresponds to the front slot of the camera image, not its top edge.
export default function Camera({ className = "", style }: { className?: string; style?: CSSProperties }) {
  const [landing, setLanding] = useState<Landing | null>(null);
  const [stage, setStage] = useState<"printing" | "landing" | "settled">("printing");
  const [printScrollY, setPrintScrollY] = useState(0);
  const [photoPhase, setPhotoPhase] = useState<PhotoPhase>("visible");
  const photoHidden = photoPhase !== "visible";
  const reduce = useReducedMotion();

  useEffect(() => {
    if (!landing) return;
    let currentPhase: PhotoPhase = "visible";
    let finishTimer: number | undefined;
    const change = (phase: PhotoPhase) => {
      currentPhase = phase;
      setPhotoPhase(phase);
    };
    const sync = () => {
      if (Math.abs(window.scrollY - printScrollY) <= 2) {
        if (currentPhase !== "visible") {
          window.clearTimeout(finishTimer);
          change("visible");
        }
        return;
      }
      if (currentPhase !== "visible") return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        change("hidden");
        return;
      }
      change("evaporating");
      finishTimer = window.setTimeout(() => change("hidden"), 1000);
    };
    window.addEventListener("scroll", sync, { passive: true });
    const frame = requestAnimationFrame(sync);
    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(finishTimer);
      window.removeEventListener("scroll", sync);
    };
  }, [landing, printScrollY]);

  return (
    <div className={`${className} h-[112em] w-[165em]`} style={style}>
      <div className={`absolute inset-0 z-10 transition-transform duration-300 ease-out ${landing && stage !== "settled" ? "-rotate-[5deg]" : "-rotate-[11deg] hover:-rotate-[5deg] focus-within:-rotate-[5deg]"}`}>
        <button
          type="button"
          aria-label="Print a Polaroid photo"
          onClick={() => {
            if (landing) return;
            const width = window.innerWidth;
            setPrintScrollY(window.scrollY);
            setLanding(width < 768 ? { x: -155, y: 148, rotate: -3 } : width < 1250 ? { x: -158, y: 66, rotate: -8 } : { x: 135, y: -5, rotate: 6 });
            setStage(reduce ? "settled" : "printing");
            playCameraSound();
          }}
          className="peer/camera absolute inset-0 z-10 cursor-pointer"
        >
          <Image src="/images/home/hero/camera.png" alt="" width={546} height={370} priority draggable={false} className="absolute inset-0 h-full w-full drop-shadow-[0_4px_4px_rgba(0,0,0,0.25)]" />
        </button>
        {!landing && <span className="pointer-events-none absolute -top-[19em] right-0 font-hand text-[color:var(--gray)] opacity-0 transition-opacity duration-300 peer-hover/camera:opacity-100 peer-focus-visible/camera:opacity-100 max-md:hidden">
          <span className="whitespace-nowrap text-[12em]">Press me!</span>
        </span>}
        {landing && stage === "printing" && (
          /* The mask is aligned with the actual angled black slot in the source
             image. A straight paper feed cannot show outside these edges. */
          <div style={{ opacity: photoHidden ? 0 : 1 }} className="pointer-events-none absolute left-[74em] top-[96em] z-20 h-[106.5em] w-[83em] origin-top-left -rotate-[5deg] overflow-hidden">
            <motion.div
              className="absolute left-[.75em] top-0 h-[162em] w-[125em] origin-top-left"
              initial={{ y: "-105.3em", scale: .65 }}
              animate={{ y: "0em", scale: .65 }}
              transition={{ duration: .82, ease: "linear" }}
              onAnimationComplete={() => setStage("landing")}
            >
              <PolaroidFace />
            </motion.div>
          </div>
        )}
      </div>
      {landing && stage !== "printing" && (
        <motion.div
          className="absolute left-[78em] top-[97em] z-20 h-[162em] w-[125em] pointer-events-none"
          style={{ transformOrigin: "0% 0%" }}
          initial={reduce ? false : { x: "0em", y: "0em", scale: .65, rotate: -10 }}
          animate={{
            x: `${landing.x - 15}em`,
            y: `${landing.y - 2}em`,
            scale: 1,
            rotate: landing.rotate,
          }}
          transition={reduce ? { duration: 0 } : { duration: .55, ease: [0.22, 0.8, 0.25, 1] }}
          onAnimationComplete={() => setStage("settled")}
        >
          <Link
            href="/aboutpage"
            aria-label="Tap to learn more about me"
            aria-hidden={photoHidden || undefined}
            tabIndex={photoHidden || stage !== "settled" ? -1 : 0}
            className={`absolute inset-0 block rounded-[2em] shadow-[0_5px_15px_rgba(0,0,0,0.14)] transition-opacity duration-350 motion-reduce:transition-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand ${photoPhase === "hidden" ? "pointer-events-none invisible opacity-0" : photoPhase === "evaporating" ? "pointer-events-none opacity-0" : stage === "settled" ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-100"}`}
          >
            <PolaroidFace />
          </Link>
          {stage === "settled" && <HeroRoleAnnotation variant="polaroid" text="Open to relocating :O" originY={printScrollY} />}
        </motion.div>
      )}
    </div>
  );
}
