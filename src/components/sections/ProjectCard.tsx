"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { m, useInView } from "framer-motion";
import { Project } from "@/lib/content";
import { Numeral } from "@/components/primitives/Numeral";
import { RevealOnScroll } from "@/components/motion/RevealOnScroll";
import { Lightbox } from "@/components/motion/Lightbox";

// An outbound project link: "Live site ↗" / "Source ↗". The visible label is
// short; the accessible name adds the project and the new-tab warning. It is
// an explicit aria-label (starting with the visible text, so voice control
// still matches it): building it from hidden child text made Chrome insert a
// stray space ("Live site : Project"), since the link is a flex container.
function ProjectLink({ href, label, project }: { href: string; label: string; project: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${label}: ${project} (opens in a new tab)`}
      className="group/link relative inline-flex items-center gap-1.5 py-1.5 text-[11px] font-bold uppercase tracking-widest text-primary transition-colors duration-200 hover:text-primary-hover"
    >
      {label}
      <span
        aria-hidden="true"
        className="transition-[color,transform] duration-200 ease-out group-hover/link:text-accent group-focus-visible/link:text-accent pointer-fine:group-hover/link:-translate-y-0.5 pointer-fine:group-hover/link:translate-x-0.5"
      >
        &#8599;
      </span>
      <span
        aria-hidden="true"
        className="absolute bottom-1 left-0 h-px w-full origin-left scale-x-0 bg-accent transition-transform duration-200 ease-out pointer-fine:group-hover/link:scale-x-100 group-focus-visible/link:scale-x-100"
      />
    </a>
  );
}

export function ProjectCard({
  project,
  index,
  featured = false,
  wide = false,
}: {
  project: Project;
  index: number;
  featured?: boolean;
  // A full-row card that isn't the featured closer. Only changes the image
  // `sizes` hint, so Next serves a file big enough for the wider plate.
  wide?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const isCaseStudy = Boolean(project.what);
  // The title only promises a click (underline + arrow on hover) when it
  // really goes somewhere: the live site.
  const linked = Boolean(project.liveUrl);
  const cardDelay = 0.1 + index * 0.1;

  // Deliberate three-tier scale across the Work section: the featured piece
  // (the last card) is the largest as the section's closing statement; Project 01
  // (index 0) is next, carrying the strongest presence of the side-by-side
  // pair; Project 02 (index 1) steps down a size, giving the two-column
  // spread real hierarchy instead of two identically-weighted items. Any other
  // non-featured card (e.g. the full-width Project 03) takes Project 01's tier.
  const numeralSize = featured
    ? "text-7xl md:text-9xl"
    : index === 1
      ? "text-5xl md:text-7xl"
      : "text-6xl md:text-8xl";
  const titleSize = featured ? "text-3xl md:text-5xl" : index === 1 ? "text-xl md:text-3xl" : "text-2xl md:text-4xl";

  // One detector: IntersectionObserver via useInView. It used to share the job
  // with a hand-rolled scroll/resize fallback, added after a whileInView reveal
  // elsewhere failed to fire. The way that fails is a target that is fully
  // clipped at the start (see the About fix: Chromium never reports a target
  // clipped to nothing as visible). The element observed here is the image
  // button, which is never clipped. The fallback also fired 200px before the
  // card reached the screen, so the wipe used to play partly off-screen; it
  // now starts just inside the viewport, in step with the card's own reveal.
  const imageRef = useRef<HTMLButtonElement>(null);
  // The margin is vertical-only ("-80px 0px"): a single "-80px" also trims 80px
  // off the left and right of the viewport, which would leave a narrow plate
  // outside that band covered by the wipe forever.
  const showImage = useInView(imageRef, { once: true, margin: "-80px 0px" });

  return (
    <RevealOnScroll delay={cardDelay} duration={0.6} y={30}>
      <div className="group">
        <div className="flex items-start gap-4 mb-6">
          <Numeral
            n={index + 1}
            className={`-mt-1 block transition-transform duration-300 pointer-fine:group-hover:translate-x-[3px] ${numeralSize}`}
          />
          {/* When linked, the underline and arrow respond to the title link
              itself (hovered or keyboard-focused, via :has on this row), not to
              hovering anywhere on the card. The link is stretched over the whole
              heading block so the hit area matches what lights up. */}
          <div className={`flex items-start gap-2 pt-2 md:pt-4 ${linked ? "group/title" : ""}`}>
            <div className="transition-transform duration-300 ease-[cubic-bezier(0.4,0,0.2,1)] pointer-fine:group-hover:translate-x-[4px]">
              {project.category && (
                <p className="text-xs uppercase tracking-widest text-tertiary font-bold mb-1">{project.category}</p>
              )}
              <h3
                className={`relative inline-block font-black uppercase tracking-tight balance leading-none text-primary ${titleSize}`}
              >
                {linked ? (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="after:absolute after:inset-0 after:content-['']"
                  >
                    {project.name}
                    <span className="sr-only"> (live site, opens in a new tab)</span>
                  </a>
                ) : (
                  project.name
                )}
                {linked && (
                  <span
                    aria-hidden="true"
                    className="absolute left-0 -bottom-1.5 h-[3px] w-12 origin-left scale-x-0 bg-accent opacity-0 transition-[transform,opacity] duration-500 ease-[cubic-bezier(0.4,0,0.2,1)] pointer-fine:group-has-[a:hover]/title:scale-x-100 pointer-fine:group-has-[a:hover]/title:opacity-100 group-has-[a:focus-visible]/title:scale-x-100 group-has-[a:focus-visible]/title:opacity-100"
                  />
                )}
              </h3>
            </div>
            {/* Kept in the layout even when unlinked (invisible either way at
                rest): it reserves the same width, so titles wrap identically. */}
            <span
              aria-hidden="true"
              className={`hidden md:inline-block -translate-x-1.5 text-accent opacity-0 transition-[opacity,transform] duration-300 ${
                linked
                  ? "pointer-fine:group-has-[a:hover]/title:translate-x-0 pointer-fine:group-has-[a:hover]/title:opacity-100 group-has-[a:focus-visible]/title:translate-x-0 group-has-[a:focus-visible]/title:opacity-100"
                  : ""
              }`}
            >
              &rarr;
            </span>
          </div>
        </div>

        <button
          ref={imageRef}
          type="button"
          onClick={() => setOpen(true)}
          aria-label={`Enlarge: ${project.imageAlt}`}
          className={`group/plate relative block w-full overflow-hidden rounded-[4px] border border-subtle bg-canvas transition-[transform,border-color] duration-[400ms] ease-out pointer-fine:group-hover:scale-[1.01] pointer-fine:group-hover:border-strong ${
            // The logo artwork is a 1:1 square — at full row width that renders
            // taller than the viewport itself (measured: 1304px at 1440px wide,
            // 145% of viewport height). Capping the width keeps it a genuine
            // "big, confident" moment without forcing 1.5 screens of scroll
            // through one image before reaching the title or metadata.
            featured ? "max-w-[640px]" : ""
          }`}
          style={{ aspectRatio: `${project.imageWidth} / ${project.imageHeight}` }}
        >
          <m.div
            initial={{ scale: 1.04 }}
            animate={showImage ? { scale: 1 } : undefined}
            transition={{ duration: 1, delay: cardDelay + 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0"
            data-reveal=""
          >
            <div className="relative h-full w-full transition-transform duration-[600ms] ease-[cubic-bezier(0.16,1,0.3,1)] pointer-fine:group-hover:scale-[1.02]">
              <Image
                src={project.image}
                alt={project.imageAlt}
                fill
                // Featured card is capped at max-w-[640px] above, so it never needs more
                // than 640 CSS px; declaring 1200px made Next serve ~4x the pixels.
                // A wide card spans the Container's content box: max 1400px
                // minus md:px-12 on each side = 1304px. Half-width cards only
                // pair up from lg (see Work.tsx); below that they are full width.
                sizes={
                  featured
                    ? "(min-width: 768px) 640px, 100vw"
                    : wide
                      ? "(min-width: 1400px) 1304px, (min-width: 768px) calc(100vw - 96px), 100vw"
                      : "(min-width: 1024px) 600px, (min-width: 768px) calc(100vw - 96px), 100vw"
                }
                className="object-contain"
              />
            </div>
          </m.div>
          {/* The left-to-right wipe, done with a transform instead of an
              animated clip-path (which repaints every frame): a cover in the
              plate's own colour, pinned to the right edge, shrinks to nothing
              and uncovers the image from the left. */}
          <m.div
            aria-hidden="true"
            initial={{ scaleX: 1 }}
            animate={showImage ? { scaleX: 0 } : undefined}
            transition={{ duration: 1, delay: cardDelay + 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0 origin-right bg-canvas"
            // If the animation system never starts (JavaScript off included)
            // the cover would never move off the image, so globals.css removes
            // it (see the reveal fallback there).
            data-reveal="cover"
          />
          {/* "This opens" cue. Mouse: revealed on hover, as before. Touch
              devices have no hover, so it is shown at rest there; keyboard
              users get it when the image button has focus. aria-hidden because
              the button's own label ("Enlarge: ...") already says it. */}
          <span
            aria-hidden="true"
            className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 text-[10px] uppercase tracking-wide bg-elevated border border-subtle text-primary px-2 py-1 opacity-0 translate-y-1 transition-[opacity,transform] duration-300 pointer-fine:group-hover:opacity-100 pointer-fine:group-hover:translate-y-0 pointer-coarse:opacity-100 pointer-coarse:translate-y-0 group-focus-visible/plate:opacity-100 group-focus-visible/plate:translate-y-0"
          >
            Enlarge <span className="transition-transform duration-300 pointer-fine:group-hover:translate-x-0.5">&rarr;</span>
          </span>
        </button>

        <div className="mt-6">
          {isCaseStudy ? (
            <div className={featured ? "grid grid-cols-12 gap-x-6" : ""}>
              <div className={featured ? "col-span-12 md:col-span-7" : ""}>
                {project.why && (
                  <div className="border-l-2 border-accent pl-4 mb-5 transition-transform duration-300 pointer-fine:group-hover:translate-x-[3px]">
                    <p className="text-[11px] uppercase tracking-widest text-tertiary font-bold mb-2">The brief</p>
                    <p className="text-lg md:text-xl font-medium leading-snug text-primary balance">
                      {project.why}
                    </p>
                  </div>
                )}
                {project.what && (
                  <>
                    <p className="text-[11px] uppercase tracking-widest text-tertiary mb-1.5">What I built</p>
                    <p className="text-sm leading-relaxed text-secondary">{project.what}</p>
                  </>
                )}
              </div>
              <div className={featured ? "col-span-12 md:col-span-4 md:col-start-9 mt-4 md:mt-0" : "mt-3"}>
                {project.role && (
                  <p className="text-xs text-secondary leading-relaxed mb-2">
                    <span className="font-medium">Role &mdash; </span>
                    {project.role}
                  </p>
                )}
                {project.techStack && (
                  <p className="text-[10px] uppercase tracking-widest text-tertiary">
                    {project.techStack.join(" / ")}
                  </p>
                )}
                {project.features && project.features.length > 0 && (
                  <ul className="mt-4 text-sm text-secondary space-y-1 list-disc list-inside marker:text-tertiary">
                    {project.features.map((f) => (
                      <li key={f}>{f}</li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          ) : (
            project.note && (
              <div className="border-l-2 border-accent pl-4 max-w-xl">
                <p className="text-[11px] uppercase tracking-widest text-tertiary font-bold mb-2">The piece</p>
                <p className="text-sm leading-relaxed text-secondary">{project.note}</p>
              </div>
            )
          )}
          {(project.liveUrl || project.repoUrl) && (
            <div className="mt-5 flex flex-wrap gap-x-6 gap-y-1">
              {project.liveUrl && <ProjectLink href={project.liveUrl} label="Live site" project={project.name} />}
              {project.repoUrl && <ProjectLink href={project.repoUrl} label="Source" project={project.name} />}
            </div>
          )}
        </div>
      </div>

      <Lightbox
        open={open}
        onClose={() => setOpen(false)}
        src={project.image}
        alt={project.imageAlt}
        width={project.imageWidth}
        height={project.imageHeight}
      />
    </RevealOnScroll>
  );
}
