"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const links = [
  { label: "Work", href: "/#work" },
  { label: "About", href: "/aboutpage" },
  { label: "Garden", href: "/play" },
  { label: "Contact", href: "/#v2contact" },
];

const CASE_STUDIES = ["/saciva", "/soldesignsystem", "/soakmaster", "/doodlelearning", "/bloom"];
const WORK_PAGES = ["/", ...CASE_STUDIES, "/targetgauge", "/mysteryscience"];

// Figma › Top nav (node 662:1115): links are #1e1e1e, hover #3f92c9, the current page #0071bc; the logo tilts on hover.
const isCurrent = (href: string, pathname: string) =>
  href === "/#work" ? WORK_PAGES.includes(pathname) : href.startsWith("/#") ? false : pathname === href;

export default function Nav() {
  const pathname = usePathname();
  const smart = CASE_STUDIES.includes(pathname);
  const [visible, setVisible] = useState(true);
  const [scrolled, setScrolled] = useState(false);

  // Once the page scrolls, the bar gets a sheer glass backing (heavy blur, almost no tint, so colours show through) so the links stay readable over content.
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
        className={`pointer-events-none absolute inset-0 bg-white/[0.06] backdrop-blur-[22px] backdrop-saturate-[1.3] transition-opacity duration-300 motion-reduce:transition-none ${scrolled ? "opacity-100" : "opacity-0"}`}
      />
      <div className="relative mx-auto flex h-[56px] w-full max-w-[1200px] items-start justify-between px-5 pt-3 min-[1200px]:px-0">
        <Link href="/" aria-label="Home" className="group/logo">
          <Image src="/icons/logo.svg" alt="" width={31} height={33} priority className="transition-transform duration-200 ease-out group-hover/logo:rotate-[15deg] group-focus-visible/logo:rotate-[15deg] motion-reduce:transition-none" />
        </Link>
        <nav className="type-display-s flex gap-4 !font-normal pt-[5px] max-[599px]:text-[16px] min-[600px]:gap-12">
          {links.map((l) => (
            <Link
              key={l.label}
              href={l.href}
              aria-current={isCurrent(l.href, pathname) ? "page" : undefined}
              className={`transition-colors duration-150 ${isCurrent(l.href, pathname) ? "text-[#0071bc]" : "text-[#1e1e1e] hover:text-[#3f92c9] focus-visible:text-[#3f92c9]"}`}
            >
              {l.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
