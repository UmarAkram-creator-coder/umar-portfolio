"use client";

import { useEffect, useRef } from "react";
import { AnimatePresence, m } from "framer-motion";
import Image from "next/image";
import { useFocusTrap } from "./useFocusTrap";

export function Lightbox({
  open,
  onClose,
  src,
  alt,
  width,
  height,
}: {
  open: boolean;
  onClose: () => void;
  src: string;
  alt: string;
  width: number;
  height: number;
}) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  // Focus starts on Close, Tab cannot leave the overlay, and on close focus
  // returns to the image button that opened it.
  useFocusTrap(dialogRef, open, { initialFocusRef: closeRef });

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <m.div
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-label={alt}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.15 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0a0a0a]/95 p-6 md:p-12"
          // Mounts at opacity 0; if the animation system never starts it
          // would open invisibly. Shown at rest then (globals.css).
          data-reveal=""
          onClick={onClose}
        >
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close image"
            className="absolute top-5 right-5 text-xs uppercase tracking-widest text-scrim-fg transition-colors duration-150 hover:bg-scrim-fg hover:text-[#0a0a0a] border border-scrim-fg/40 px-3 py-2"
          >
            Close
          </button>
          <m.div
            initial={{ scale: 0.97 }}
            animate={{ scale: 1 }}
            exit={{ scale: 0.97 }}
            transition={{ duration: 0.15 }}
            className="relative max-h-full max-w-full"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={src}
              alt={alt}
              width={width}
              height={height}
              sizes="100vw"
              className="max-h-[85vh] w-auto h-auto rounded-[4px] border border-scrim-fg/20 object-contain"
            />
          </m.div>
        </m.div>
      )}
    </AnimatePresence>
  );
}
