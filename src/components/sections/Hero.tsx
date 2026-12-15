"use client";

import { useEffect } from "react";
import Image from "next/image";
import { m, useMotionValue, useSpring, useTransform, useReducedMotion } from "framer-motion";
import { hero, identity } from "@/lib/content";
import { Container } from "@/components/primitives/Container";
import { Numeral } from "@/components/primitives/Numeral";
import { HeroNameLine } from "@/components/motion/HeroNameLine";
import { EASE_SOFT, enterStyle } from "@/components/motion/enter";

/**
 * The entire page-load choreography, in one table.
 *
 * Order is the brief's: grid, label, UMAR, AKRAM, portrait, accent rule,
 * subtitle, description, then the three CTAs a hundred milliseconds apart.
 * Keeping it here rather than scattered through the JSX is what makes the
 * budget checkable — see the assertion at the bottom of this file. The last
 * element is timed to land exactly on HERO_BUDGET.
 *
 * Every entrance is a CSS animation timed from this table (see enter.ts), so
 * the hero is drawn with the first paint rather than after hydration. Under
 * prefers-reduced-motion the entrances are skipped and content is shown as-is.
 */
const HERO_BUDGET = 1.2;
const HERO = {
  grid: { delay: 0, duration: 0.55 },
  label: { delay: 0.1, duration: 0.45 },
  firstName: { delay: 0.2, duration: 0.55 },
  lastName: { delay: 0.35, duration: 0.55 },
  accentRule: { delay: 0.58, duration: 0.4 },
  portrait: { delay: 0.55, duration: 0.55 },
  caption: { delay: 0.7, duration: 0.35 },
  subtitle: { delay: 0.6, duration: 0.45 },
  description: { delay: 0.7, duration: 0.45 },
  ctaPrimary: { delay: 0.7, duration: 0.35 },
  ctaSecondary: { delay: 0.8, duration: 0.35 },
  availability: { delay: 0.9, duration: 0.3 },
} as const;

// How far the portrait is pulled back over the end of the wordmark, in em of
// the wordmark's own font-size. "M" is 0.953em wide at weight 900, so 0.15em
// covers ~16% of its trailing edge — the plane is broken, the letterform is
// still whole. Because it is an em offset applied to the element that sits
// immediately after the text in flow, the overlap is identical at every
// breakpoint and does not depend on knowing how wide the text renders.
const PORTRAIT_OVERLAP = "-ml-[0.15em]";

// Desktop-only pointer depth: the hero's layers (background grid, wordmark,
// portrait) drift a few px against the cursor at different intensities, giving
// the flat composition a sense of physical depth. Touch/pen input is ignored
// outright (pointerType check), and reduced-motion users never get the handler
// wired up at all — the layers simply stay put. Worst-case counter-drift is
// ~10px, an order of magnitude less than the clearance to the nearest
// readable letter, so it cannot eat into the name.
function useHeroDepth() {
  const prefersReducedMotion = useReducedMotion();
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const springConfig = { stiffness: 150, damping: 20, mass: 0.5 };
  const x = useSpring(rawX, springConfig);
  const y = useSpring(rawY, springConfig);

  function onPointerMove(e: React.PointerEvent<HTMLElement>) {
    if (prefersReducedMotion || e.pointerType !== "mouse") return;
    const rect = e.currentTarget.getBoundingClientRect();
    rawX.set((e.clientX - rect.left) / rect.width - 0.5);
    rawY.set((e.clientY - rect.top) / rect.height - 0.5);
  }

  function onPointerLeave() {
    rawX.set(0);
    rawY.set(0);
  }

  return { x, y, onPointerMove, onPointerLeave };
}

/** The framed portrait plus its caption. Rendered twice — stacked above the
 *  wordmark on mobile, overlapping its trailing edge on desktop — because the
 *  two placements need different entrance timing and caption alignment, not
 *  just a class swap. */
function Portrait({ align = "right", delay }: { align?: "right" | "center"; delay: number }) {
  return (
    <figure className="m-0">
      {/* Hover is a hint of life, not an invitation: 2% of scale and a slightly
          deeper bloom over 400ms, with the cursor left as default so nothing
          suggests the frame is clickable. pointer-fine keeps it off touch
          devices, where a hover state would stick after a tap. */}
      <div
        className="relative aspect-[431/579] cursor-default overflow-hidden rounded-[4px] bg-[var(--portrait-wash)] transition-[transform,box-shadow] duration-[400ms] ease-out pointer-fine:hover:scale-[1.02] pointer-fine:hover:shadow-[var(--portrait-glow-hover)]"
        style={{ border: "var(--portrait-border)", boxShadow: "var(--portrait-glow)" }}
      >
        <Image
          src="/portrait.png"
          alt={`${identity.name}, ${identity.role}`}
          width={431}
          height={579}
          sizes="(min-width: 768px) 320px, 230px"
          className="h-full w-full object-cover grayscale contrast-125"
          loading="eager"
          fetchPriority="high"
        />
      </div>
      <div
        className={align === "right" ? "enter flex justify-end" : "enter"}
        style={enterStyle({ delay, duration: HERO.caption.duration, from: "translateY(10px)", ease: EASE_SOFT })}
      >
        {/* Role and location get a line each. On desktop the caption shrink-
            wraps (w-max) and hangs off the portrait's right edge rather than
            wrapping inside it — at md the frame is only ~170px wide, far too
            narrow to hold the role on one line.

            The right edge is pinned with flex justify-end, not ml-auto: when
            a block box is wider than its container, auto margins resolve to 0
            and the excess spills out to the RIGHT, so below ~1250px the
            caption slid past the portrait and off the section (clipped by its
            overflow-hidden at 768). An end-justified flex item overflows on
            the start side instead, so it extends left, below the wordmark. */}
        <figcaption
          className={`mt-4 text-[0.625rem] uppercase leading-[1.7] tracking-[0.18em] text-tertiary ${
            align === "right" ? "w-max whitespace-nowrap text-right" : "text-center"
          }`}
        >
          <span className="block">{identity.role}</span>
          <span className="block">{identity.location}</span>
        </figcaption>
      </div>
    </figure>
  );
}

export function Hero() {
  // Line one is the first word, line two is everything after it. A one-word
  // name renders a single line instead of crashing on an undefined second
  // word (which failed the whole build); a three-word name keeps the rest
  // together on line two.
  const [firstName = "", ...rest] = identity.name.trim().split(/\s+/);
  const lastName = rest.join(" ");
  const depth = useHeroDepth();

  // CSS animations restart whenever an element goes from display:none to
  // shown — which happens to one of the two portraits each time the viewport
  // crosses 768px (e.g. rotating a phone). Once the entrance budget has passed,
  // switch the entrance animations off so anything shown later just appears.
  useEffect(() => {
    const t = window.setTimeout(
      () => document.documentElement.classList.add("entrance-done"),
      (HERO_BUDGET + 0.1) * 1000
    );
    return () => window.clearTimeout(t);
  }, []);

  // The wordmark's accent rule: a thin line under the "R" of the last line
  // (AKRAM today), which is itself set in text-accent. Derived rather than
  // hardcoded so it survives a change to identity.name; with no "R" there is
  // simply no rule.
  const accentIndex = (lastName || firstName).toUpperCase().indexOf("R");

  const gridX = useTransform(depth.x, [-0.5, 0.5], [2.5, -2.5]);
  const gridY = useTransform(depth.y, [-0.5, 0.5], [2.5, -2.5]);
  const typeX = useTransform(depth.x, [-0.5, 0.5], [-3.5, 3.5]);
  const typeY = useTransform(depth.y, [-0.5, 0.5], [-3.5, 3.5]);
  const portraitX = useTransform(depth.x, [-0.5, 0.5], [-7, 7]);
  const portraitY = useTransform(depth.y, [-0.5, 0.5], [-7, 7]);

  return (
    <section
      id="main"
      aria-labelledby="hero-heading"
      onPointerMove={depth.onPointerMove}
      onPointerLeave={depth.onPointerLeave}
      // Full viewport less the sticky nav (h-16 / md:h-20), so the whole
      // composition — wordmark through CTAs — resolves above the fold.
      className="relative flex min-h-[calc(100svh-4rem)] flex-col justify-center overflow-hidden bg-canvas text-primary md:min-h-[calc(100svh-5rem)]"
    >
      {/* The entrance fade lives on this wrapper and the texture's own
          --grid-opacity on the child, so the two multiply instead of the
          entrance overriding the texture's low opacity. */}
      <m.div
        style={{ x: gridX, y: gridY, ...enterStyle(HERO.grid) }}
        className="enter-fade pointer-events-none absolute inset-0"
        aria-hidden="true"
      >
        <div className="bg-grid absolute inset-0" />
      </m.div>

      <div className="bg-noise pointer-events-none absolute inset-0" aria-hidden="true" />
      <div
        className="hero-bloom pointer-events-none absolute -right-[15%] top-[10%] hidden h-[60vh] w-[45vw] rounded-full blur-[120px] md:block"
        aria-hidden="true"
      />

      <Container className="relative z-10 py-12 md:py-16">
        {/* The label enters from the left; everything below it rises. */}
        <div
          className="enter mb-10 flex items-center gap-4 md:mb-14"
          style={enterStyle({ ...HERO.label, from: "translateX(-20px)", ease: EASE_SOFT })}
        >
          <Numeral n={1} boxed />
          <span className="text-[0.6875rem] uppercase tracking-[0.35em] text-tertiary">Introduction</span>
          <span aria-hidden="true" className="h-px w-16 bg-strong md:w-24" />
        </div>

        {/* Mobile: portrait sits above the wordmark, centered, no overlap. */}
        <div
          className="enter mx-auto mb-10 w-[62%] max-w-[230px] md:hidden"
          style={enterStyle({ ...HERO.portrait, from: "scale(0.95)" })}
        >
          <Portrait align="center" delay={HERO.caption.delay} />
        </div>

        {/* The wordmark and the portrait are flex siblings, NOT overlaid grid
            items. That is the whole fix: the portrait is laid out immediately
            after the text and pulled back by a fixed em offset, so the overlap
            is a property of the flow rather than an estimate of where the
            glyphs land. Both items are shrink-0 — if anything ever does not
            fit, the overflow goes right (clipping the portrait's outer edge)
            and can never push the portrait left into the name.

            The font-size lives on this flex container so PORTRAIT_OVERLAP's em
            resolves against the wordmark, not the root.

            Sizing is derived from Archivo's real weight-900 advance widths:
            AKRAM = 4.0945em, UMAR = 3.2425em. The clamp is solved against
            3.9445·F + portraitWidth <= containerWidth at every breakpoint, so
            AKRAM always fits the container and the portrait always lands clear
            of the last readable letter. UMAR, being 0.85em narrower, clears
            the frame by 170px+ at desktop sizes. */}
        <div className="flex items-end text-[clamp(2.5rem,20vw,20rem)] md:text-[clamp(2.75rem,16vw,15rem)]">
          <m.h1
            id="hero-heading"
            style={{ x: typeX, y: typeY }}
            className="shrink-0 font-black uppercase leading-[0.85] tracking-[-0.03em] text-primary"
          >
            <span className="sr-only">{identity.name}</span>{" "}
            <span aria-hidden="true" className="block">
              <HeroNameLine
                text={firstName.toUpperCase()}
                delay={HERO.firstName.delay}
                duration={HERO.firstName.duration}
                accentIndex={lastName ? undefined : accentIndex}
                accentDuration={HERO.accentRule.duration}
              />
              {lastName && (
                <>
                  {" "}
                  <HeroNameLine
                    text={lastName.toUpperCase()}
                    delay={HERO.lastName.delay}
                    duration={HERO.lastName.duration}
                    accentIndex={accentIndex}
                    accentDuration={HERO.accentRule.duration}
                    className="text-accent"
                  />
                </>
              )}
            </span>
          </m.h1>

          <div
            className={`hidden w-[22vw] max-w-[320px] shrink-0 translate-y-[14%] md:block ${PORTRAIT_OVERLAP}`}
          >
            <div className="enter" style={enterStyle({ ...HERO.portrait, from: "scale(0.95)" })}>
              <m.div style={{ x: portraitX, y: portraitY }}>
                <Portrait delay={HERO.caption.delay} />
              </m.div>
            </div>
          </div>
        </div>

        {/* Held to the left columns so it can never reach the portrait's
            territory at any breakpoint, however the copy reflows. */}
        <div className="mt-16 grid grid-cols-12 md:mt-24">
          <div className="col-span-12 md:col-span-8 lg:col-span-7">
            <div className="enter" style={enterStyle({ ...HERO.subtitle, from: "translateY(20px)", ease: EASE_SOFT })}>
              {/* One colour for the whole line — eyebrow and headline are a
                  single text run on purpose. Do not re-split this. */}
              <p className="balance text-xl font-medium leading-[1.15] text-primary sm:text-2xl md:text-3xl lg:text-4xl">
                {hero.eyebrow} {hero.headline}
              </p>
            </div>

            <div
              className="enter mt-6 max-w-lg md:mt-8"
              style={enterStyle({ ...HERO.description, from: "translateY(20px)", ease: EASE_SOFT })}
            >
              <p className="text-base leading-relaxed text-secondary md:text-lg">{hero.supporting}</p>
            </div>

            <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-5">
              <div className="enter" style={enterStyle({ ...HERO.ctaPrimary, from: "translateY(20px)", ease: EASE_SOFT })}>
                <a
                  href={hero.ctaHref}
                  className="group -my-2.5 inline-flex cursor-pointer items-center gap-3 py-2.5 text-base font-bold uppercase tracking-wide text-primary transition-[color,transform] duration-200 ease-out hover:text-primary-hover active:scale-[0.98] md:text-lg"
                >
                  <span className="relative border-b-2 border-strong pb-1.5">
                    {hero.ctaLabel}
                    {/* A full-width rule scaled from its left edge: the same
                        look as animating width, without the per-frame layout. */}
                    <span
                      aria-hidden="true"
                      className="absolute -bottom-[2px] left-0 h-[2px] w-full origin-left scale-x-0 bg-accent transition-transform duration-200 ease-out pointer-fine:group-hover:scale-x-100 group-focus-visible:scale-x-100"
                    />
                  </span>
                  <span
                    aria-hidden="true"
                    className="inline-block transition-transform duration-200 ease-out pointer-fine:group-hover:translate-x-1"
                  >
                    &rarr;
                  </span>
                </a>
              </div>

              <div className="enter" style={enterStyle({ ...HERO.ctaSecondary, from: "translateY(20px)", ease: EASE_SOFT })}>
                <a
                  href="#contact"
                  className="group relative -my-2 inline-block cursor-pointer py-2 text-sm font-medium uppercase tracking-wide text-secondary transition-colors duration-200 ease-out hover:text-primary active:scale-[0.98]"
                >
                  Get in Touch
                  <span
                    aria-hidden="true"
                    className="absolute bottom-1 left-0 h-px w-full origin-left scale-x-0 bg-accent transition-transform duration-200 ease-out pointer-fine:group-hover:scale-x-100 group-focus-visible:scale-x-100"
                  />
                </a>
              </div>

              <div
                className="enter flex items-center gap-2 text-xs uppercase tracking-widest text-tertiary"
                style={enterStyle({ ...HERO.availability, from: "translateY(20px)", ease: EASE_SOFT })}
              >
                <span className="status-dot" aria-hidden="true" />
                {hero.availability}
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

// Fails the build if the choreography above ever drifts past its budget. The
// whole point of keeping the timings in one table is that the sequence stays
// short, and that is exactly the kind of constraint that rots silently.
const HERO_END = Math.max(...Object.values(HERO).map((step) => step.delay + step.duration));
if (HERO_END > HERO_BUDGET) {
  throw new Error(`Hero entrance runs ${HERO_END.toFixed(2)}s, over the ${HERO_BUDGET}s budget.`);
}
