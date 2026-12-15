import { ImageResponse } from "next/og";
import { archivoFonts, ogColors as c } from "@/lib/og";

// Browser-tab icon: the same "UA" boxed monogram as the nav logo and the
// apple-touch icon, filled edge to edge so it holds up at 16-32px. Dark ground
// with a light frame, so it reads on both light and dark tab strips.
// Generated at build time. (Next cannot generate a favicon.ico, so this PNG
// replaces it; the manifest points here too.)
export const size = { width: 32, height: 32 };
export const contentType = "image/png";

export default async function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: c.base,
        }}
      >
        <div
          style={{
            width: 28,
            height: 28,
            border: `2px solid ${c.primary}`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontFamily: "Archivo",
            fontSize: 13,
            fontWeight: 900,
            letterSpacing: -0.3,
            color: c.primary,
          }}
        >
          UA
        </div>
      </div>
    ),
    { ...size, fonts: await archivoFonts() }
  );
}
