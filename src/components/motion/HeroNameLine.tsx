"use client";

import { motion } from "framer-motion";

// easeOut, expressed as the cubic-bezier framer takes directly.
const EASE_OUT = [0.16, 1, 0.3, 1] as const;

// Tight enough that a five-letter word finishes its internal cascade in 120ms.
// The word still reads as one gesture rather than five; anything longer pushed
// the hero's entrance past its 1.2s budget.
const LETTER_STAGGER = 0.03;

/**
 * One line of the hero wordmark, split per glyph so the entrance can stagger
 * left-to-right. The split is purely visual: the hero's <h1> carries the real
 * name in an sr-only span and marks this output aria-hidden, so assistive tech
 * never reads the name letter by letter.
 *
 * Only transform and opacity animate — the rise is a percentage of the glyph's
 * own box rather than a fixed 40px, so it stays proportional at every clamp()
 * size instead of looking violent on mobile and timid at 240px.
 *
 * Exactly one glyph per composition may carry the accent rule (`accentIndex`)
 * — the hero's single permitted use of red in the wordmark. It draws itself in
 * after the last letter has landed rather than arriving with it, so it reads as
 * a deliberate editorial mark rather than part of the type.
 */
export function HeroNameLine({
  text,
  delay = 0,
  duration = 0.55,
  accentIndex,
  accentDuration = 0.4,
}: {
  text: string;
  delay?: number;
  duration?: number;
  /** Index of the single glyph that gets the thin accent rule beneath it. */
  accentIndex?: number;
  accentDuration?: number;
}) {
  return (
    <span className="block whitespace-nowrap">
      {[...text].map((char, i) => (
        <motion.span
          key={`${char}-${i}`}
          initial={{ opacity: 0, y: "18%" }}
          animate={{ opacity: 1, y: "0%" }}
          transition={{ duration, delay: delay + i * LETTER_STAGGER, ease: EASE_OUT }}
          className="relative inline-block"
        >
          {/* A lone space in its own inline-block collapses to zero width, so
              multi-word lines would run together. A no-break space keeps it. */}
          {char === " " ? "\u00A0" : char}
          {i === accentIndex && (
            <motion.span
              aria-hidden="true"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{
                duration: accentDuration,
                delay: delay + text.length * LETTER_STAGGER + 0.08,
                ease: EASE_OUT,
              }}
              // Uses --accent, so it deepens to #DC2626 on light ground automatically.
              // "R" at weight 900 has a 0.829em advance, ~0.70em of which is
              // ink. Insetting 0.07em a side keeps the rule inside the
              // letterform rather than spanning its advance width. `bottom` is
              // in em so the gap below the baseline holds at every clamp()
              // size, and the rule stays a hairline 3px at any scale.
              className="absolute inset-x-[0.07em] bottom-[0.025em] h-[3px] origin-left bg-accent"
            />
          )}
        </motion.span>
      ))}
    </span>
  );
}
