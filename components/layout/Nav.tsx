"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const links = [
  { label: "Work", href: "/#work" },
  { label: "About", href: "/aboutpage" },
  { label: "Play", href: "/play" },
  { label: "Let’s talk!", href: "/#v2contact" },
];

const CASE_STUDIES = ["/saciva", "/soldesignsystem", "/soakmaster", "/doodlelearning", "/bloom", "/mysteryscience", "/targetgauge"];
const WORK_PAGES = ["/", ...CASE_STUDIES];

// Figma › Top nav (node 662:1115): links are #1e1e1e, hover #3f92c9, the current page #0071bc; the logo tilts on hover.
const isCurrent = (href: string, pathname: string) =>
  href === "/#work" ? WORK_PAGES.includes(pathname) : href.startsWith("/#") ? false : pathname === href;

export default function Nav() {
  const pathname = usePathname();
  const hasContactFooter = WORK_PAGES.includes(pathname) || pathname === "/aboutpage" || pathname === "/play";
  const [scrolled, setScrolled] = useState(false);

  // Once the page scrolls, the bar gets a sheer glass backing (heavy blur, almost no tint, so colours show through) so the links stay readable over content.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className="ht-nav fixed inset-x-0 top-0 z-30 transition-opacity duration-300"
    >
      <div
        aria-hidden
        className={`pointer-events-none absolute inset-0 bg-white/[0.06] backdrop-blur-[22px] backdrop-saturate-[1.3] transition-opacity duration-300 motion-reduce:transition-none ${scrolled ? "opacity-100" : "opacity-0"}`}
      />
      <div className="home-page relative flex h-[56px] items-start justify-between pt-3">
        <Link href="/" aria-label="Home" className="group/logo">
          <Image src="/icons/logo.svg" alt="" width={31} height={33} priority className="transition-transform duration-200 ease-out group-hover/logo:rotate-[15deg] group-focus-visible/logo:rotate-[15deg] motion-reduce:transition-none" />
        </Link>
        <nav className="type-display-s flex gap-4 !font-normal pt-[5px] max-[599px]:text-[16px] min-[600px]:gap-12">
          {links.map((l) => {
            const localContact = l.href === "/#v2contact" && hasContactFooter;
            const NavLink = localContact ? "a" : Link;
            return (
            <NavLink
              key={l.label}
              href={localContact ? "#v2contact" : l.href}
              onClick={localContact ? (event) => {
                if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
                if (!window.dispatchEvent(new Event("portfolio:open-contact", { cancelable: true }))) event.preventDefault();
              } : undefined}
              aria-current={isCurrent(l.href, pathname) ? "page" : undefined}
              className={`ht-nav-link transition-colors duration-150 ${isCurrent(l.href, pathname) ? "text-[#0071bc]" : "text-[#1e1e1e] hover:text-[#3f92c9] focus-visible:text-[#3f92c9]"}`}
            >
              {l.label}
            </NavLink>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
