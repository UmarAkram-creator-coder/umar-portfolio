import { enterStyle } from "./enter";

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
 * The entrance is a CSS animation (see enter.ts), so the name is drawn with
 * the first paint instead of waiting for JavaScript. Only transform and
 * opacity animate — the rise is a percentage of the glyph's own box rather
 * than a fixed 40px, so it stays proportional at every clamp() size instead of
 * looking violent on mobile and timid at 240px.
 *
 * Exactly one glyph per composition may carry the accent rule (`accentIndex`).
 * It draws itself in after the last letter has landed rather than arriving
 * with it, so it reads as a deliberate editorial mark rather than part of the
 * type. A whole line can also be tinted via `className` (the hero sets the
 * last name in `text-accent`); the rule keeps its own --accent-fill colour.
 */
export function HeroNameLine({
  text,
  delay = 0,
  duration = 0.55,
  accentIndex,
  accentDuration = 0.4,
  className,
}: {
  text: string;
  delay?: number;
  duration?: number;
  /** Index of the single glyph that gets the thin accent rule beneath it. */
  accentIndex?: number;
  accentDuration?: number;
  /** Extra classes for the line, e.g. a text colour token. */
  className?: string;
}) {
  return (
    <span className={`block whitespace-nowrap ${className ?? ""}`}>
      {[...text].map((char, i) => (
        <span
          key={`${char}-${i}`}
          className="enter relative inline-block"
          style={enterStyle({ delay: delay + i * LETTER_STAGGER, duration, from: "translateY(18%)" })}
        >
          {/* A lone space in its own inline-block collapses to zero width, so
              multi-word lines would run together. A no-break space keeps it. */}
          {char === " " ? " " : char}
          {i === accentIndex && (
            <span
              aria-hidden="true"
              // Uses --accent-fill: the exact brand red #C42222 in both themes,
              // matching the share card. As a 3px graphic it only needs 3:1,
              // which it clears on both dark surfaces (3.39 / 3.16).
              // "R" at weight 900 has a 0.829em advance, ~0.70em of which is
              // ink. Insetting 0.07em a side keeps the rule inside the
              // letterform rather than spanning its advance width. `bottom` is
              // in em so the gap below the baseline holds at every clamp()
              // size, and the rule stays a hairline 3px at any scale.
              className="enter-rule absolute inset-x-[0.07em] bottom-[0.025em] h-[3px] origin-left bg-accent-fill"
              style={enterStyle({ delay: delay + text.length * LETTER_STAGGER + 0.08, duration: accentDuration })}
            />
          )}
        </span>
      ))}
    </span>
  );
}
