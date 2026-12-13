"use client";

import { RefObject, useEffect, useMemo, useRef } from "react";

const FOCUSABLE = [
  "a[href]",
  "button:not([disabled])",
  "input:not([disabled])",
  "select:not([disabled])",
  "textarea:not([disabled])",
  '[tabindex]:not([tabindex="-1"])',
].join(",");

// Only elements a keyboard user could actually land on: anything inside a
// display:none subtree (e.g. the desktop nav at mobile width) has no client
// rects and is skipped.
function focusableIn(container: HTMLElement) {
  return Array.from(container.querySelectorAll<HTMLElement>(FOCUSABLE)).filter(
    (el) => el.getClientRects().length > 0
  );
}

/**
 * Keeps keyboard focus inside `containerRef` while `active` is true.
 *
 * On activation it remembers what had focus (usually the button that opened
 * the overlay) and moves focus to `initialFocusRef`, or to the first focusable
 * element. Tab and Shift+Tab then wrap around inside the container instead of
 * escaping into the page behind it. On deactivation focus goes back to the
 * remembered element, so keyboard users resume exactly where they left off.
 *
 * Call the returned `skipRestore()` just before closing when focus should NOT
 * go back — e.g. after following an in-page link, where the browser's own
 * focus handling for the link target is the better outcome.
 */
export function useFocusTrap<T extends HTMLElement>(
  containerRef: RefObject<T | null>,
  active: boolean,
  { initialFocusRef }: { initialFocusRef?: RefObject<HTMLElement | null> } = {}
) {
  const shouldRestore = useRef(true);

  useEffect(() => {
    const container = containerRef.current;
    if (!active || !container) return;

    const previouslyFocused =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;
    shouldRestore.current = true;

    (initialFocusRef?.current ?? focusableIn(container)[0])?.focus();

    function onKeyDown(e: KeyboardEvent) {
      if (e.key !== "Tab" || !container) return;
      const items = focusableIn(container);
      if (items.length === 0) {
        e.preventDefault();
        return;
      }
      const first = items[0];
      const last = items[items.length - 1];
      const current = document.activeElement;
      const outside = !container.contains(current);

      if (e.shiftKey && (current === first || outside)) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && (current === last || outside)) {
        e.preventDefault();
        first.focus();
      }
    }

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      if (shouldRestore.current && previouslyFocused?.isConnected) previouslyFocused.focus();
    };
  }, [active, containerRef, initialFocusRef]);

  // Stable identity, so callers can list the returned object in effect deps
  // without re-running those effects on every render.
  return useMemo(
    () => ({
      skipRestore: () => {
        shouldRestore.current = false;
      },
    }),
    []
  );
}
