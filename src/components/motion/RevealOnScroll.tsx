"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

export function RevealOnScroll({
  children,
  delay = 0,
  duration = 0.5,
  className = "",
  as = "div",
  y = 24,
  x,
  scaleFrom,
  mount = false,
}: {
  children: ReactNode;
  delay?: number;
  /** Override the default 500ms — used for slower, more deliberate reveals
   * (e.g. the hero portrait) without changing the pace everywhere else. */
  duration?: number;
  className?: string;
  as?: "div" | "span";
  y?: number;
  /** Horizontal entrance instead of the default vertical one (e.g. Services
   * rows sliding in from the left). Ignored if scaleFrom is set. */
  x?: number;
  /** Optional starting scale (e.g. 0.96) for a cinematic zoom-settle entrance. */
  scaleFrom?: number;
  /** Fire on mount instead of on scroll-into-view. Use this for content
   * that's always above the fold (the hero) — waiting on an IntersectionObserver
   * callback there is both unnecessary and, in some timing conditions
   * (fast loads, dev-mode hot refresh), unreliable enough to leave the
   * element stuck at its pre-animation opacity:0. */
  mount?: boolean;
}) {
  const MotionTag = as === "span" ? motion.span : motion.div;
  const offset = x !== undefined ? { x } : { y };
  const offsetSettled = x !== undefined ? { x: 0 } : { y: 0 };
  const initial = scaleFrom ? { opacity: 0, ...offset, scale: scaleFrom } : { opacity: 0, ...offset };
  const settled = scaleFrom ? { opacity: 1, ...offsetSettled, scale: 1 } : { opacity: 1, ...offsetSettled };
  const transition = { duration, delay, ease: [0.22, 1, 0.36, 1] as const };

  if (mount) {
    return (
      <MotionTag initial={initial} animate={settled} transition={transition} className={className}>
        {children}
      </MotionTag>
    );
  }

  return (
    <MotionTag
      initial={initial}
      whileInView={settled}
      viewport={{ once: true, margin: "-100px" }}
      transition={transition}
      className={className}
    >
      {children}
    </MotionTag>
  );
}
