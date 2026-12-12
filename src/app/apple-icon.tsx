import { ImageResponse } from "next/og";
import { archivoFonts, ogColors as c } from "@/lib/og";

// Home-screen icon for iOS/iPadOS ("Add to Home Screen"). Same "UA" boxed
// monogram as the nav logo, drawn on the dark ground so it reads on any
// wallpaper. Generated at build time.
export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default async function AppleIcon() {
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
            width: 112,
            height: 112,
            border: `8px solid ${c.primary}`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontFamily: "Archivo",
            fontSize: 46,
            fontWeight: 900,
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
