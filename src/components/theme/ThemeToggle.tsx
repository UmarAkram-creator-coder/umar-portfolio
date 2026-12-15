"use client";

import { useLayoutEffect, useSyncExternalStore } from "react";

function subscribe(callback: () => void) {
  const observer = new MutationObserver(callback);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  return () => observer.disconnect();
}

function getSnapshot() {
  return document.documentElement.getAttribute("data-theme") === "light" ? "light" : "dark";
}

// Never actually painted — the anti-flash script in layout.tsx sets the real
// attribute before hydration, so the client snapshot above is what renders.
function getServerSnapshot() {
  return "dark" as const;
}

// Module-scoped so rapid double-toggles cancel the previous cleanup instead of
// stacking timers and stripping the class mid-fade.
let transitionTimer = 0;

export function ThemeToggle({ className = "" }: { className?: string }) {
  const theme = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  // Development only, in practice: Strict Mode remounts <html> and strips the
  // attribute the inline script in layout.tsx set. Re-apply it before paint.
  // In production the attribute is already correct and this is a no-op.
  useLayoutEffect(() => {
    if (document.documentElement.hasAttribute("data-theme")) return;
    let t: string | null = null;
    try {
      t = localStorage.getItem("theme");
    } catch {}
    if (!t) t = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", t);
  }, []);

  function toggle() {
    const next = theme === "dark" ? "light" : "dark";
    const root = document.documentElement;

    // Enable the global colour cross-fade only for the length of the switch.
    // Leaving it on permanently would drag every hover state out to 300ms;
    // scoping it to this window keeps hovers at their own snappier durations.
    // The class is applied before the attribute flips so the transition has
    // something to interpolate from.
    root.classList.add("theme-transition");
    root.setAttribute("data-theme", next);
    window.clearTimeout(transitionTimer);
    transitionTimer = window.setTimeout(() => root.classList.remove("theme-transition"), 320);

    try {
      localStorage.setItem("theme", next);
    } catch {
      // localStorage unavailable — theme just won't persist across visits
    }
  }

  return (
    <button
      type="button"
      onClick={toggle}
      // The label names the action, so there is no aria-pressed: a pressed
      // state on top of a label that flips gives two conflicting signals.
      aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
      className={`relative h-11 w-11 flex items-center justify-center text-primary hover:text-accent transition-colors ${className}`}
    >
      <svg
        viewBox="0 0 24 24"
        width="18"
        height="18"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={`absolute transition-[opacity,transform] duration-[400ms] ease-out ${
          theme === "dark" ? "opacity-0 rotate-180 scale-50" : "opacity-100 rotate-0 scale-100"
        }`}
      >
        <circle cx="12" cy="12" r="4.5" />
        <path d="M12 2v2.5M12 19.5V22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M2 12h2.5M19.5 12H22M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8" />
      </svg>
      <svg
        viewBox="0 0 24 24"
        width="18"
        height="18"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={`absolute transition-[opacity,transform] duration-[400ms] ease-out ${
          theme === "dark" ? "opacity-100 rotate-0 scale-100" : "opacity-0 -rotate-180 scale-50"
        }`}
      >
        <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z" />
      </svg>
    </button>
  );
}
