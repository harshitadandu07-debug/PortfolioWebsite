"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "motion/react";
import { hero } from "@/content/home";
import AnimatedFooter from "@/features/animated-footer/components/AnimatedFooter";
import "./home-footer.css";

// The footer. Scrolling down ends the page on the credit line: the cream page with its curved,
// curled-corner edge over a short blue strip. The blue footer is fixed under the page.
// Scrolling on at the very end (wheel or touch, no pause needed) stretches the page up against resistance; pull
// far enough and it stays lifted, and the animated contact footer is there in the blue beneath it. Let go early
// and it springs back; scrolling up closes it. It only ever stretches up.
const BASE = 27; // px of blue under the curved edge at the end of the page (the original footer height)
const SOFT = 200; // px the page can be pulled up before it commits, with resistance
const COMMIT = 140; // how hard the pull has to be (before resistance) to stay open
const CURVE_VW = 9; // height of the curve artwork (4096x368) as a share of the viewport width, rounded up
const FOOTER_PAD = { bottom: 67, top: 0 }; // room under the scene for the credit and links, and between the paper edge and the scene
const PHONE_ROW = 24; // extra room below 640px, where the credit gets its own row
const CREDIT = "Harshita x Figma × Claude Code <3";
const CONTACT_HASH = "#v2contact"; // the nav's "Contact" link: jumps to the end and opens the footer

// Returns how far (px) the page is currently lifted by the pull. `openPx` is how far it lifts when opened.
function usePageLift(enabled: boolean, openPx: number, onOpenChange: (open: boolean) => void) {
  const target = useMotionValue(0);
  const lift = useSpring(target, { stiffness: 210, damping: 24, mass: 0.6 });
  const openHeight = useRef(openPx);
  const isOpen = useRef(false);
  const notify = useRef(onOpenChange);
  useEffect(() => {
    notify.current = onOpenChange;
    openHeight.current = openPx;
    if (isOpen.current) target.set(openPx); // the scene resized while open: follow it
  }, [openPx, onOpenChange, target]);

  useEffect(() => {
    if (!enabled) return;
    let pull = 0; // how hard the user is pushing, before resistance
    let touchY: number | null = null;
    let release: number | undefined;
    let contactFrame = 0;
    const root = document.documentElement;
    const atEnd = () => window.scrollY + window.innerHeight >= root.scrollHeight - 1;
    const setOpen = (value: boolean) => {
      if (isOpen.current === value) return;
      isOpen.current = value;
      notify.current(value);
    };
    const letGo = () => {
      pull = 0;
      if (!isOpen.current) target.set(0);
    };
    const open = () => {
      setOpen(true);
      target.set(openHeight.current);
    };
    const close = () => {
      setOpen(false);
      pull = 0;
      target.set(0);
    };
    const push = (delta: number) => {
      if (isOpen.current) return;
      pull = Math.min(Math.max(pull + delta, 0), 1200);
      if (pull >= COMMIT) return open();
      target.set(SOFT * (1 - Math.exp(-pull / 320))); // diminishing returns
      window.clearTimeout(release);
      release = window.setTimeout(letGo, 140);
    };
    // Scrolling a long message inside the form must not count as scrolling the page.
    const inScrollableText = (e: Event) => e.target instanceof HTMLTextAreaElement && e.target.scrollTop > 0;
    const onWheel = (e: WheelEvent) => {
      if (inScrollableText(e)) return;
      // The browser may already have scrolled the page up by the time this runs, so closing can't depend on atEnd().
      if (e.deltaY < 0 && isOpen.current) return close();
      if (!atEnd()) {
        return;
      }
      if (e.deltaY < 0) return push(e.deltaY);
      push(e.deltaY * 0.8); // scrolling on past the end, in the same gesture or a new one, pulls the page up
    };
    // The nav's "Contact" link jumps to the end with this hash in the URL: that opens the footer straight away.
    const openFromHash = () => {
      if (window.location.hash !== CONTACT_HASH || !atEnd()) return;
      window.history.replaceState(null, "", window.location.pathname + window.location.search); // so scrolling back down later does not re-open it
      open();
    };
    const openFromNav = (event: Event) => {
      event.preventDefault();
      cancelAnimationFrame(contactFrame);
      window.scrollTo({ top: document.documentElement.scrollHeight, behavior: "smooth" });
      const deadline = performance.now() + 2000;
      const waitForBottom = () => {
        if (atEnd()) { open(); return; }
        if (performance.now() < deadline) contactFrame = requestAnimationFrame(waitForBottom);
      };
      contactFrame = requestAnimationFrame(waitForBottom);
    };
    const onScroll = () => {
      if (isOpen.current && !atEnd()) return close(); // any way of leaving the end (keys, scrollbar) closes it too
      openFromHash();
    };
    const onTouchStart = (e: TouchEvent) => {
      touchY = e.touches[0].clientY;
    };
    const onTouchMove = (e: TouchEvent) => {
      if (touchY === null) return;
      const dy = touchY - e.touches[0].clientY;
      touchY = e.touches[0].clientY;
      if (inScrollableText(e)) return;
      if (dy < 0 && isOpen.current) return close();
      if (dy < 0) return push(dy * 0.9);
      if (atEnd()) push(dy * 0.9);
    };
    const onTouchEnd = () => {
      touchY = null;
      window.clearTimeout(release);
      letGo();
    };
    // The browser's own bounce would stack on top of this one.
    const previous = root.style.overscrollBehaviorY;
    root.style.overscrollBehaviorY = "none";
    window.addEventListener("wheel", onWheel, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("hashchange", openFromHash);
    window.addEventListener("portfolio:open-contact", openFromNav);
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: true });
    window.addEventListener("touchend", onTouchEnd, { passive: true });
    const landed = window.setTimeout(openFromHash, 600); // arriving on the page with the hash already in the URL
    return () => {
      window.clearTimeout(release);
      window.clearTimeout(landed);
      root.style.overscrollBehaviorY = previous;
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("hashchange", openFromHash);
      window.removeEventListener("portfolio:open-contact", openFromNav);
      cancelAnimationFrame(contactFrame);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("touchend", onTouchEnd);
    };
  }, [enabled, target]);
  return lift;
}

// `paper` is the page colour above the curved edge: cream on the homepage/About, white on the case studies.
export default function HomeFooter({ children, paper = "cream", contactHeading, alignToWork = true }: { children: ReactNode; paper?: "cream" | "white"; contactHeading?: readonly [string, string]; alignToWork?: boolean }) {
  const reduce = useReducedMotion();
  const [sceneH, setSceneH] = useState(640); // the animated footer reports its real height once it has measured itself
  const [viewportH, setViewportH] = useState(900);
  const [phone, setPhone] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  useEffect(() => {
    const update = () => {
      setViewportH(window.innerHeight);
      setPhone(window.innerWidth < 640);
    };
    const raf = requestAnimationFrame(update);
    window.addEventListener("resize", update);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", update);
    };
  }, []);

  const padBottom = FOOTER_PAD.bottom + (phone ? PHONE_ROW : 0);
  const openPx = sceneH + padBottom + FOOTER_PAD.top;
  const lift = usePageLift(!reduce, openPx, setIsOpen);
  const pageY = useTransform(lift, (v) => -v);
  const footer = (
    <AnimatedFooter tone="light" caseStudy={paper === "white"} contactHeading={contactHeading} alignToWork={alignToWork} maxHeight={Math.max(320, viewportH - padBottom - FOOTER_PAD.top - 40)} onHeightChange={setSceneH} visible={isOpen} />
  );

  // Reduced motion: the page never lifts, so the footer counts as open and stays reachable. (The markup is the same
  // for everyone, so server and client agree; home-footer.css turns the reveal into a plain section for these users.)
  useEffect(() => {
    if (reduce) queueMicrotask(() => setIsOpen(true));
  }, [reduce]);

  return (
    <>
      {/* Everything above the fixed blue. Opaque, so the blue only shows once the curved edge lifts. */}
      <motion.div className="relative z-10" style={{ y: pageY }}>
        <div className={`${paper === "white" ? "bg-white" : "bg-cream"} pb-[36px]`}>{children}</div>
        {/* The page's curved edge. Its lower half is transparent, so the fixed blue shows through it. The shadow
            falls only below the paper (the clip drops anything above the edge); -1px hides a seam. */}
        <div className="hf-curve pointer-events-none -mt-px" style={{ filter: "drop-shadow(0 10px 12px rgba(0, 0, 0, 0.28))", clipPath: "inset(0 0 -80px 0)" }}>
          <Image src={paper === "white" ? "/images/shared/footer-curve-white.png" : "/images/shared/footer-curve.png"} alt="" width={4096} height={368} sizes="100vw" className="block h-auto w-full" />
        </div>
        {/* The blue strip the page ends on. */}
        <div className="hf-curve pointer-events-none" aria-hidden style={{ height: BASE }} />
        <div id="v2contact" aria-hidden className="h-px" />
      </motion.div>

      <div className="hf-blue fixed inset-x-0 bottom-0 z-0 overflow-hidden bg-brand" style={{ height: `calc(${BASE + openPx}px + ${CURVE_VW}vw)` }}>
        {/* The animated footer. Hidden behind the page until it opens, so it must not be reachable by keyboard until then. */}
        <div className="hf-scene absolute inset-x-0" style={{ bottom: padBottom }} inert={!isOpen} aria-hidden={!isOpen}>
          <div className={alignToWork ? "cs-page" : "home-page"}>{footer}</div>
        </div>
        {/* The credit in Mynerve 16 / 24 on the right page margin, mirroring LinkedIn / Email on the left. On phones it is
            too long to share their row, so it sits under them on the left margin. */}
        <p className="hf-made absolute bottom-[12px] sm:bottom-[20px] whitespace-nowrap font-hand text-[16px] leading-[24px] text-white max-sm:!right-auto max-sm:left-[var(--page-margin)]" style={{ right: `max(var(--page-margin), calc((100% - ${alignToWork ? "var(--cs-max)" : "var(--home-max)"}) / 2))` }}>{CREDIT}</p>
        <div className="hf-links absolute bottom-[46px] sm:bottom-[22px] flex w-[173px] justify-between text-[16px] leading-[22px] text-white" style={{ left: `max(var(--page-margin), calc((100% - ${alignToWork ? "var(--cs-max)" : "var(--home-max)"}) / 2))` }}>
          <a href={hero.linkedin} className="font-bold underline-offset-4 hover:underline">
            LinkedIn
          </a>
          <a href={hero.email} className="font-semibold underline-offset-4 hover:underline">
            Email
          </a>
        </div>
      </div>
    </>
  );
}
