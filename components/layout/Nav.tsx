"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type MouseEvent } from "react";
import { flushSync } from "react-dom";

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

  // Phones: the links fold into a menu button that opens a full-screen list.
  const [open, setOpen] = useState(false);
  const header = useRef<HTMLElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!open) return;
    // While it is open the page behind can't scroll, be tapped or take keyboard focus.
    const behind = [...(header.current?.parentElement?.children ?? [])].filter((el): el is HTMLElement => el instanceof HTMLElement && el !== header.current && !el.inert);
    behind.forEach((el) => { el.inert = true; });
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      button.current?.focus();
    };
    const wide = window.matchMedia("(min-width: 768px)");
    const onWide = () => { if (wide.matches) setOpen(false); };
    window.addEventListener("keydown", onKey);
    wide.addEventListener("change", onWide);
    return () => {
      behind.forEach((el) => { el.inert = false; });
      document.body.style.overflow = overflow;
      window.removeEventListener("keydown", onKey);
      wide.removeEventListener("change", onWide);
    };
  }, [open]);

  // Once the page scrolls, the bar gets a sheer glass backing (heavy blur, almost no tint, so colours show through) so the links stay readable over content.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const items = (className: string) => links.map((l) => {
    const localContact = l.href === "/#v2contact" && hasContactFooter;
    const NavLink = localContact ? "a" : Link;
    const current = isCurrent(l.href, pathname);
    return (
      <NavLink
        key={l.label}
        href={localContact ? "#v2contact" : l.href}
        onClick={(event: MouseEvent) => {
          if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
          if (open) flushSync(() => setOpen(false)); // the page has to be scrollable again before the link scrolls it
          if (localContact && !window.dispatchEvent(new Event("portfolio:open-contact", { cancelable: true }))) event.preventDefault();
        }}
        aria-current={current ? "page" : undefined}
        className={`ht-nav-link transition-colors duration-150 ${current ? "text-[#0071bc]" : "text-[#1e1e1e] hover:text-[#3f92c9] focus-visible:text-[#3f92c9]"} ${className}`}
      >
        {l.label}
      </NavLink>
    );
  });
  const bar = "absolute left-[11px] h-[2px] w-[18px] rounded-full bg-[#1e1e1e] transition-transform duration-200 ease-out motion-reduce:transition-none";

  return (
    <header
      ref={header}
      className={`ht-nav fixed inset-x-0 top-0 transition-opacity duration-300 ${open ? "z-50" : "z-30"}`}
    >
      <div
        aria-hidden
        className={`pointer-events-none absolute inset-0 bg-white/[0.06] backdrop-blur-[22px] backdrop-saturate-[1.3] transition-opacity duration-300 motion-reduce:transition-none ${scrolled ? "opacity-100" : "opacity-0"}`}
      />
      {/* The open menu's backdrop sits under the logo and button, so both stay in place. */}
      <div aria-hidden className={`fixed inset-0 bg-[var(--cream)] transition-[opacity,visibility] duration-200 motion-reduce:transition-none md:hidden ${open ? "visible opacity-100" : "invisible opacity-0"}`} />
      <div className="home-page relative flex h-[56px] items-start justify-between pt-3">
        <Link href="/" aria-label="Home" onClick={() => setOpen(false)} className="group/logo">
          <Image src="/icons/logo.svg" alt="" width={31} height={33} priority className="transition-transform duration-200 ease-out group-hover/logo:rotate-[15deg] group-focus-visible/logo:rotate-[15deg] motion-reduce:transition-none" />
        </Link>
        <nav aria-label="Main" className="type-display-s hidden gap-12 !font-normal pt-[5px] md:flex">{items("")}</nav>
        {/* The pale disc keeps the icon readable over the dark case-study heroes; the ring around it makes the target 48px. */}
        <button
          ref={button}
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen(!open)}
          className="relative -mt-[3px] size-10 rounded-full bg-white/75 backdrop-blur-[8px] after:absolute after:-inset-1 md:hidden"
        >
          <span aria-hidden className={`${bar} top-[15px] ${open ? "translate-y-[4px] rotate-45" : ""}`} />
          <span aria-hidden className={`${bar} top-[23px] ${open ? "-translate-y-[4px] -rotate-45" : ""}`} />
        </button>
      </div>
      <nav
        id="mobile-menu"
        aria-label="Menu"
        className={`fixed inset-x-0 bottom-0 top-[56px] overflow-y-auto overscroll-contain transition-[opacity,visibility] duration-200 motion-reduce:transition-none md:hidden ${open ? "visible opacity-100" : "invisible opacity-0"}`}
      >
        <div className="home-page flex flex-col pt-6 pb-10">
          {items("type-display-m !font-normal border-b border-black/10 py-4")}
        </div>
      </nav>
    </header>
  );
}
