"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import { identity, hero } from "@/lib/content";
import { Container } from "@/components/primitives/Container";
import { ThemeToggle } from "@/components/theme/ThemeToggle";
import { useFocusTrap } from "@/components/motion/useFocusTrap";
import { EASE_SOFT, enterStyle } from "@/components/motion/enter";

const links = [
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Work", href: "#work" },
  { label: "Contact", href: "#contact" },
];

export function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string>("");
  const headerRef = useRef<HTMLElement>(null);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);

  // The trap wraps the whole header, not just the menu panel: the hamburger
  // that closes the menu lives in the header bar, outside the panel, and a
  // keyboard user has to be able to Tab back to it. Focus returns to it on close.
  const trap = useFocusTrap(headerRef, open, { initialFocusRef: firstLinkRef });

  useEffect(() => {
    if (open) {
      const onKey = (e: KeyboardEvent) => {
        if (e.key === "Escape") setOpen(false);
      };
      // The menu only exists below md: past 768px it is hidden by CSS while
      // `open` would stay true, leaving the scroll lock on with no visible way
      // to close it. Close it when the viewport grows past the breakpoint.
      // 48rem matches Tailwind's md. Skip the focus restore: the hamburger is
      // display:none at that width, so there is nothing to return focus to.
      const desktop = window.matchMedia("(min-width: 48rem)");
      const onBreakpoint = () => {
        if (desktop.matches) {
          trap.skipRestore();
          setOpen(false);
        }
      };
      onBreakpoint();
      desktop.addEventListener("change", onBreakpoint);
      document.addEventListener("keydown", onKey);
      document.body.style.overflow = "hidden";
      return () => {
        desktop.removeEventListener("change", onBreakpoint);
        document.removeEventListener("keydown", onKey);
        document.body.style.overflow = "";
      };
    }
  }, [open, trap]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Which nav link is "current" is derived from which section sits in a thin
  // band across the middle of the viewport. The old version only ever *set*
  // the active link when a section entered the band, never cleared it, and
  // didn't watch the hero — so scrolling back to the top left "About" lit.
  // Now every section between the links is observed, the band's contents are
  // tracked, and the active link is recomputed from them on every change.
  useEffect(() => {
    // Section id -> nav link it lights up ("" = none). The hero lights none;
    // the "Built with" strip sits visually inside Services, so it keeps
    // Services lit instead of flickering to nothing.
    const owner: Record<string, string> = {
      main: "",
      about: "#about",
      services: "#services",
      skills: "#services",
      work: "#work",
      contact: "#contact",
    };
    const sections = Object.keys(owner)
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);
    if (sections.length === 0) return;

    const inBand = new Set<string>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) inBand.add(entry.target.id);
          else inBand.delete(entry.target.id);
        }
        // The band is ~1% of the viewport, so it holds two sections only in
        // the instant a boundary crosses it; take the later one.
        const current = sections.filter((s) => inBand.has(s.id)).pop();
        setActive(current ? owner[current.id] : "");
      },
      // A thin band just above the middle of the viewport (47%-48%). A thick
      // band (it was 5%) often straddles two sections near a boundary, so the
      // highlight disagreed with what was actually mid-screen.
      { rootMargin: "-47% 0px -52% 0px", threshold: 0 }
    );
    sections.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <header
      ref={headerRef}
      // Entrance is CSS, not framer, so the header is drawn with the first
      // paint instead of after hydration (see enter.ts).
      style={enterStyle({ delay: 0, duration: 0.4, from: "translateY(-12px)", ease: EASE_SOFT })}
      className={`enter sticky top-0 z-40 border-b border-subtle bg-canvas/80 text-primary backdrop-blur-xl backdrop-saturate-150 ${
        scrolled ? "h-14 md:h-16" : "h-16 md:h-20"
      }`}
    >
      <Container className="flex h-full items-center justify-between">
        <a href="#main" className="group flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center border-2 border-strong font-black text-xs tabular transition-[color,border-color,transform] duration-150 group-hover:border-accent group-hover:text-accent pointer-fine:group-hover:-rotate-6">
            UA
          </span>
          <span className="hidden sm:inline font-black uppercase tracking-tight text-lg">
            {identity.name}
          </span>
        </a>

        <nav className="hidden md:flex items-center gap-8" aria-label="Primary">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              aria-current={active === l.href ? "true" : undefined}
              className={`group relative inline-block text-sm font-medium uppercase tracking-wide py-1 transition-[color,transform] duration-150 pointer-fine:hover:-translate-y-px ${
                active === l.href ? "text-accent" : "text-secondary hover:text-primary"
              }`}
            >
              {l.label}
              <span
                aria-hidden="true"
                className={`absolute left-0 -bottom-0.5 h-[2px] w-full origin-left bg-accent transition-transform duration-[250ms] ease-out ${
                  active === l.href ? "scale-x-100" : "scale-x-0 pointer-fine:group-hover:scale-x-100"
                }`}
              />
            </a>
          ))}
          {/* From lg only: at 768-1023 the bar has no room for it, and the
              badge wrapped onto three lines and the name onto two. The hero
              states the same availability just below the header. */}
          <span className="hidden lg:flex items-center gap-2 text-xs uppercase tracking-wide text-secondary">
            <span className="status-dot status-dot--static" aria-hidden="true" />
            {hero.availability}
          </span>
          <ThemeToggle />
        </nav>

        <div className="md:hidden flex items-center gap-1">
          <ThemeToggle />
          <button
            type="button"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
            className="inline-flex flex-col justify-center gap-1.5 h-11 w-11 items-end"
          >
            <span className={`block h-[2px] w-6 bg-primary transition-transform ${open ? "translate-y-[5px] rotate-45" : ""}`} />
            <span className={`block h-[2px] w-6 bg-primary transition-transform ${open ? "-translate-y-[5px] -rotate-45" : ""}`} />
          </button>
        </div>
      </Container>

      {/* The hamburger's aria-controls needs a target that exists in both
          states. AnimatePresence unmounts the menu when closed, so the id
          lives on this always-present wrapper and the menu mounts inside it. */}
      <div id="mobile-menu" className="md:hidden">
        <AnimatePresence>
          {open && (
            <m.nav
              aria-label="Mobile"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.15 }}
              className="md:hidden border-t border-subtle bg-elevated text-primary"
              // Mounts at opacity 0; if the animation system never starts it
              // would open invisibly. Shown at rest then (globals.css).
              data-reveal=""
            >
              <Container className="flex flex-col py-2">
                {links.map((l, i) => (
                  <a
                    key={l.href}
                    ref={i === 0 ? firstLinkRef : undefined}
                    href={l.href}
                    aria-current={active === l.href ? "location" : undefined}
                    onClick={() => {
                      // Let the browser move focus to the link target as it
                      // normally would, rather than snapping back to the hamburger.
                      trap.skipRestore();
                      setOpen(false);
                    }}
                    className={`text-base font-medium uppercase tracking-wide py-4 border-b border-subtle last:border-none ${
                      active === l.href ? "text-accent" : "text-secondary"
                    }`}
                  >
                    {l.label}
                  </a>
                ))}
                <span className="flex items-center gap-2 text-xs uppercase tracking-wide text-secondary py-4">
                  <span className="status-dot" aria-hidden="true" />
                  {hero.availability}
                </span>
              </Container>
            </m.nav>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
