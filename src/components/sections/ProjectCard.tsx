"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, useInView } from "framer-motion";
import { Project } from "@/lib/content";
import { Numeral } from "@/components/primitives/Numeral";
import { RevealOnScroll } from "@/components/motion/RevealOnScroll";
import { Lightbox } from "@/components/motion/Lightbox";

export function ProjectCard({
  project,
  index,
  featured = false,
}: {
  project: Project;
  index: number;
  featured?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const isCaseStudy = Boolean(project.what);
  const cardDelay = 0.1 + index * 0.1;

  // Deliberate three-tier scale across the Work section: the featured piece
  // (index 2) is the largest as the section's closing statement; Project 01
  // (index 0) is next, carrying the strongest presence of the side-by-side
  // pair; Project 02 (index 1) steps down a size, giving the two-column
  // spread real hierarchy instead of two identically-weighted items.
  const numeralSize = featured
    ? "text-7xl md:text-9xl"
    : index === 1
      ? "text-5xl md:text-7xl"
      : "text-6xl md:text-8xl";
  const titleSize = featured ? "text-3xl md:text-5xl" : index === 1 ? "text-xl md:text-3xl" : "text-2xl md:text-4xl";

  // The image reveal previously relied solely on whileInView's own
  // IntersectionObserver callback — if that callback doesn't fire (this
  // happened for real, reproducibly, for the hero name earlier in this
  // project), clip-path stays at its initial fully-clipped state forever,
  // rendering as an empty box in the image plate's background color.
  // useInView here is the same detection mechanism, but the scroll/resize
  // listener below is a genuinely independent, geometry-based redundant
  // trigger: it only fires once the button is actually near the viewport
  // (checked directly via getBoundingClientRect, not an async callback), so
  // it can't fire prematurely for a user who hasn't scrolled there yet, but
  // it guarantees the image can never stay stuck invisible.
  const imageRef = useRef<HTMLButtonElement>(null);
  const inViewDetected = useInView(imageRef, { once: true, margin: "-80px" });
  const [inViewFallback, setInViewFallback] = useState(false);

  useEffect(() => {
    if (inViewDetected || inViewFallback) return;
    function checkPosition() {
      const el = imageRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight + 200 && rect.bottom > -200) {
        setInViewFallback(true);
      }
    }
    checkPosition();
    window.addEventListener("scroll", checkPosition, { passive: true });
    window.addEventListener("resize", checkPosition, { passive: true });
    return () => {
      window.removeEventListener("scroll", checkPosition);
      window.removeEventListener("resize", checkPosition);
    };
  }, [inViewDetected, inViewFallback]);

  const showImage = inViewDetected || inViewFallback;

  return (
    <RevealOnScroll delay={cardDelay} duration={0.6} y={30}>
      <div className="group">
        <div className="flex items-start gap-4 mb-6">
          <Numeral
            n={index + 1}
            className={`-mt-1 block transition-transform duration-300 pointer-fine:group-hover:translate-x-[3px] ${numeralSize}`}
          />
          <div className="flex items-start gap-2 pt-2 md:pt-4">
            <div className="transition-transform duration-300 ease-[cubic-bezier(0.4,0,0.2,1)] pointer-fine:group-hover:translate-x-[4px]">
              {!isCaseStudy && (
                <p className="text-xs uppercase tracking-widest text-accent font-bold mb-1">Graphic Design</p>
              )}
              <h3
                className={`relative inline-block font-black uppercase tracking-tight balance leading-none text-primary ${titleSize}`}
              >
                {project.name}
                <span
                  aria-hidden="true"
                  className="absolute left-0 -bottom-1.5 h-[3px] w-12 origin-left scale-x-0 bg-accent opacity-0 transition-[transform,opacity] duration-500 ease-[cubic-bezier(0.4,0,0.2,1)] pointer-fine:group-hover:scale-x-100 pointer-fine:group-hover:opacity-100"
                />
              </h3>
            </div>
            <span
              aria-hidden="true"
              className="hidden md:inline-block -translate-x-1.5 text-accent opacity-0 transition-[opacity,transform] duration-300 pointer-fine:group-hover:translate-x-0 pointer-fine:group-hover:opacity-100"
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
          className={`relative block w-full overflow-hidden rounded-[4px] border border-subtle bg-base transition-[transform,border-color] duration-[400ms] ease-out pointer-fine:group-hover:scale-[1.01] pointer-fine:group-hover:border-strong ${
            // The logo artwork is a 1:1 square — at full row width that renders
            // taller than the viewport itself (measured: 1304px at 1440px wide,
            // 145% of viewport height). Capping the width keeps it a genuine
            // "big, confident" moment without forcing 1.5 screens of scroll
            // through one image before reaching the title or metadata.
            featured ? "max-w-[640px]" : ""
          }`}
          style={{ aspectRatio: `${project.imageWidth} / ${project.imageHeight}` }}
        >
          <motion.div
            initial={{ scale: 1.04 }}
            animate={showImage ? { scale: 1 } : undefined}
            transition={{ duration: 1, delay: cardDelay + 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0"
          >
            <div className="relative h-full w-full transition-transform duration-[600ms] ease-[cubic-bezier(0.16,1,0.3,1)] pointer-fine:group-hover:scale-[1.02]">
              <Image
                src={project.image}
                alt={project.imageAlt}
                fill
                // Featured card is capped at max-w-[640px] above, so it never needs more
                // than 640 CSS px; declaring 1200px made Next serve ~4x the pixels.
                sizes={featured ? "(min-width: 768px) 640px, 100vw" : "(min-width: 768px) 600px, 100vw"}
                className="object-contain"
              />
            </div>
          </motion.div>
          {/* The left-to-right wipe, done with a transform instead of an
              animated clip-path (which repaints every frame): a cover in the
              plate's own colour, pinned to the right edge, shrinks to nothing
              and uncovers the image from the left. */}
          <motion.div
            aria-hidden="true"
            initial={{ scaleX: 1 }}
            animate={showImage ? { scaleX: 0 } : undefined}
            transition={{ duration: 1, delay: cardDelay + 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0 origin-right bg-base"
          />
          <span
            aria-hidden="true"
            className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 text-[10px] uppercase tracking-wide bg-elevated border border-subtle text-primary px-2 py-1 opacity-0 translate-y-1 transition-[opacity,transform] duration-300 pointer-fine:group-hover:opacity-100 pointer-fine:group-hover:translate-y-0"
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
                    <p className="text-[11px] uppercase tracking-widest text-accent font-bold mb-2">The brief</p>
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
                  <ul className="mt-4 text-sm text-secondary space-y-1 list-disc list-inside marker:text-accent">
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
                <p className="text-[11px] uppercase tracking-widest text-accent font-bold mb-2">The piece</p>
                <p className="text-sm leading-relaxed text-secondary">{project.note}</p>
              </div>
            )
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
