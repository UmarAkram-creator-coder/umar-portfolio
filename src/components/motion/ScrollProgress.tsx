"use client";

import { motion, useScroll } from "framer-motion";

// A minimal 2px read of how far through the portfolio the visitor is.
// Bound directly to Framer's scrollYProgress via a transform (scaleX), not a
// width/JS-driven rAF loop, so it stays on the compositor and costs nothing.
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();

  return (
    <motion.div
      aria-hidden="true"
      className="fixed inset-x-0 top-0 z-50 h-[2px] origin-left bg-accent"
      style={{ scaleX: scrollYProgress }}
    />
  );
}
