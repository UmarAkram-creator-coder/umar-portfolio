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
//
// It is also where the reveal fail-safe (REVEAL_INIT_SCRIPT in layout.tsx)
// learns the outcome. LazyMotion only calls this after hydration, so a
// resolved import means React is running AND the features are here: report
// "ready", which cancels the fail-safe. If the import fails, LazyMotion has
// no catch and no retry, and every reveal would stay hidden; disarm instead,
// so the content is shown at rest.
declare global {
  interface Window {
    __revealReady?: boolean;
    __revealDisarm?: (reason: string) => void;
  }
}

const loadFeatures = () =>
  import("./motionFeatures")
    .then((mod) => {
      window.__revealReady = true;
      return mod.default;
    })
    .catch((error: unknown) => {
      window.__revealDisarm?.("import-error");
      throw error;
    });

export function MotionProvider({ children }: { children: ReactNode }) {
  return (
    <LazyMotion features={loadFeatures} strict>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </LazyMotion>
  );
}
