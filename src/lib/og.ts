import { readFile } from "node:fs/promises";
import { join } from "node:path";

// Fonts for build-time image generation (share card, apple-touch icon).
// next/og renders with Satori, which cannot read the .woff2 files that
// next/font ships to the browser — it needs TTF/OTF. These two static
// Archivo weights (SIL OFL) live in src/assets/fonts and are only ever read
// at build time; they are never sent to visitors.
export async function archivoFonts() {
  const [black, medium] = await Promise.all([
    readFile(join(process.cwd(), "src/assets/fonts/Archivo-900.ttf")),
    readFile(join(process.cwd(), "src/assets/fonts/Archivo-500.ttf")),
  ]);
  return [
    { name: "Archivo", data: black, weight: 900 as const, style: "normal" as const },
    { name: "Archivo", data: medium, weight: 500 as const, style: "normal" as const },
  ];
}

// Dark-theme palette, copied from globals.css. Generated images are static
// PNGs, so they cannot read CSS variables; keep these in step if the dark
// tokens ever change.
export const ogColors = {
  base: "#0a0a0a",
  primary: "#f5f1ea",
  secondary: "#a8a29e",
  tertiary: "#857e76",
  // The brand red itself (--accent-fill), as used for the hero's "R" rule.
  accent: "#c42222",
};
