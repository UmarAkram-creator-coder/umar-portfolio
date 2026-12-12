"use client";

import { LazyMotion, MotionConfig } from "framer-motion";
import { ReactNode } from "react";

// Components use the lightweight `m` element instead of `motion`. `motion`
// bundles every framer feature (drag, layout animations, ...) whether used or
// not; `m` carries none, and LazyMotion supplies only domAnimation — animate,
// exit, hover/tap/focus and whileInView, which is everything this site uses.
//
// The features load as their own chunk, in parallel with hydration, rather
// than in the first-load bundle. Measured on a throttled phone profile, the
// hero name appears no later than with them inlined (median 3965 vs 4011 ms).
//
// `strict` makes a stray `motion.*` throw in development instead of silently
// pulling the full bundle back in.
const loadFeatures = () => import("./motionFeatures").then((mod) => mod.default);

export function MotionProvider({ children }: { children: ReactNode }) {
  return (
    <LazyMotion features={loadFeatures} strict>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </LazyMotion>
  );
}
