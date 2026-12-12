import { ImageResponse } from "next/og";
import { identity, site } from "@/lib/content";
import { archivoFonts, ogColors as c } from "@/lib/og";

// The card shown when the site is shared on LinkedIn, X, Slack, iMessage, etc.
// Generated once at build time. It is the hero's typography restated at card
// size: the wordmark, the single red rule under the "R", role and location.
export const alt = `${identity.name} — ${identity.role}, ${identity.location}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const NAME_SIZE = 196;

export default async function Image() {
  const [first = identity.name, last = ""] = identity.name.toUpperCase().split(" ");
  const accentIndex = last.indexOf("R");
  const host = new URL(site.url).host;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "60px 80px",
          background: c.base,
          color: c.primary,
          fontFamily: "Archivo",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div
            style={{
              width: 48,
              height: 48,
              border: `3px solid ${c.primary}`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 17,
              fontWeight: 900,
            }}
          >
            UA
          </div>
          <div style={{ fontSize: 17, fontWeight: 500, letterSpacing: 6, color: c.tertiary }}>PORTFOLIO</div>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            fontSize: NAME_SIZE,
            fontWeight: 900,
            lineHeight: 0.85,
            letterSpacing: -0.03 * NAME_SIZE,
          }}
        >
          <div style={{ display: "flex" }}>{first}</div>
          <div style={{ display: "flex" }}>
            {[...last].map((ch, i) => (
              <div key={i} style={{ display: "flex", position: "relative" }}>
                {ch}
                {i === accentIndex && (
                  <div
                    style={{
                      position: "absolute",
                      left: 0.07 * NAME_SIZE,
                      right: 0.07 * NAME_SIZE,
                      bottom: 0.025 * NAME_SIZE,
                      height: 5,
                      background: c.accent,
                    }}
                  />
                )}
              </div>
            ))}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-end",
            fontSize: 24,
            fontWeight: 500,
            letterSpacing: 2,
            color: c.secondary,
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
            <div>{identity.role.toUpperCase()}</div>
            <div style={{ color: c.tertiary }}>{identity.location.toUpperCase()}</div>
          </div>
          <div style={{ color: c.tertiary }}>{host}</div>
        </div>
      </div>
    ),
    { ...size, fonts: await archivoFonts() }
  );
}
