import type { CSSProperties } from "react";

// Above-the-fold entrances run as CSS animations (.enter / .enter-fade /
// .enter-rule in globals.css), not framer-motion. framer renders its `initial`
// state into the server HTML as inline opacity:0, so content stayed invisible
// until React, Next and the framer chunk had loaded and hydrated (~4-5s on a
// throttled phone). CSS animations start with the first paint, run on the
// compositor while hydration keeps the main thread busy, and leave the content
// visible if JavaScript never runs.
//
// These are the same curves the framer versions used.
export const EASE_OUT = "cubic-bezier(0.16, 1, 0.3, 1)";
export const EASE_SOFT = "cubic-bezier(0.22, 1, 0.36, 1)";

/** CSS variables that time one element's entrance. `from` is the transform it
 *  starts from (it ends at its own resting style). */
export function enterStyle({
  delay,
  duration,
  from = "none",
  ease = EASE_OUT,
}: {
  delay: number;
  duration: number;
  from?: string;
  ease?: string;
}): CSSProperties {
  return {
    "--enter-delay": `${delay}s`,
    "--enter-dur": `${duration}s`,
    "--enter-from": from,
    "--enter-ease": ease,
  } as CSSProperties;
}
