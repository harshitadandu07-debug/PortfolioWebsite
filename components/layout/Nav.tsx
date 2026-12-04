"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const links = [
  { label: "Work", href: "/#work" },
  { label: "About(me)", href: "/aboutpage" },
  { label: "Play", href: "/play" },
  { label: "Contact", href: "/#v2contact" },
];

const CASE_STUDIES = ["/saciva", "/soldesignsystem", "/soakmaster", "/doodlelearning", "/bloom"];

export default function Nav() {
  const pathname = usePathname();
  const smart = CASE_STUDIES.includes(pathname);
  const [visible, setVisible] = useState(true);
  const [scrolled, setScrolled] = useState(false);

  // Once the page scrolls, the bar gets a sheer frosted-glass backing so the links stay readable over content.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Case-study pages hide the nav while scrolling down and bring it back on scroll up.
  useEffect(() => {
    if (!smart) {
      setVisible(true);
      return;
    }
    setVisible(false);
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      if (Math.abs(y - last) < 4) return;
      setVisible(y < last);
      last = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [smart]);

  return (
    <header
      className="fixed inset-x-0 top-0 z-30 transition-opacity duration-300"
      style={{ opacity: visible ? 1 : 0, pointerEvents: visible ? "auto" : "none" }}
    >
      <div
        aria-hidden
        className={`pointer-events-none absolute inset-0 border-b border-white/50 bg-[linear-gradient(180deg,rgba(255,255,255,0.55),rgba(255,255,255,0.28))] shadow-[inset_0_1px_0_rgba(255,255,255,0.7),0_6px_24px_rgba(0,0,0,0.05)] backdrop-blur-[14px] backdrop-saturate-[1.6] transition-opacity duration-300 motion-reduce:transition-none ${scrolled ? "opacity-100" : "opacity-0"}`}
      />
      <div className="relative mx-auto flex h-[56px] w-full max-w-[1200px] items-start justify-between px-5 pt-3 min-[1200px]:px-0">
        <Link href="/" aria-label="Home">
          <Image src="/icons/logo.svg" alt="" width={31} height={33} priority />
        </Link>
        <nav className="flex gap-4 pt-[5px] font-display text-[16px] leading-6 min-[600px]:gap-12 min-[600px]:text-[20px]">
          {links.map((l) => (
            <Link key={l.label} href={l.href} className={pathname === l.href ? "text-brand" : undefined}>
              {l.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
