import type { Metadata } from "next";
import { Archivo } from "next/font/google";
import "./globals.css";
import { identity, hero, site, skills, social } from "@/lib/content";
import { MotionProvider } from "@/components/motion/MotionProvider";

// Runs synchronously while the browser parses <head>, before <body> exists,
// so the first paint already uses the right theme. Reads a saved preference
// first, falls back to the OS setting on a first visit.
//
// It must be a plain inline <script>, not next/script: `beforeInteractive`
// only queues the code on self.__next_s for Next's runtime to inject later,
// which is after first paint — that was the cause of the light-mode flash.
const THEME_INIT_SCRIPT = `(function(){try{var t=localStorage.getItem('theme');if(!t){t=window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';}document.documentElement.setAttribute('data-theme',t);}catch(e){}})();`;

// Scroll reveals are rendered in their hidden starting state (inline
// opacity 0, an offset, the image wipe's cover), and only framer-motion's
// lazily loaded features can move them on. globals.css lets that hidden state
// apply only while <html> has "reveal-armed"; without it every reveal is shown
// at rest. So this script, inline and blocking like the theme one:
//  - arms reveals before first paint (nothing visible changes when all is well);
//  - disarms them, for good, the moment anything says the animation system
//    won't start: a <script> that fails to load, the features import failing
//    (MotionProvider), or no "ready" signal within REVEAL_FAILSAFE_MS. Once
//    MotionProvider reports ready, disarming is a no-op.
// data-reveal-fallback on <html> records why, for debugging and tests.
//
// Without IntersectionObserver nothing can ever report "in view", and the
// nav's section tracker and framer both construct one unguarded: the throw
// took the whole page down to Next's error screen. So in that case an inert
// stand-in is installed (it never reports anything) and reveals stay disarmed.
const REVEAL_FAILSAFE_MS = 4000;
const REVEAL_INIT_SCRIPT = `(function(){var h=document.documentElement,w=window,done=false;function disarm(r){if(done||w.__revealReady)return;done=true;h.classList.remove('reveal-armed');h.setAttribute('data-reveal-fallback',r);}w.__revealDisarm=disarm;if(!('IntersectionObserver' in w)){var IO=function(){};IO.prototype={observe:function(){},unobserve:function(){},disconnect:function(){},takeRecords:function(){return[];}};w.IntersectionObserver=IO;disarm('no-io');return;}h.classList.add('reveal-armed');w.addEventListener('error',function(e){var t=e.target;if(t&&t.tagName==='SCRIPT')disarm('script-error');},true);setTimeout(function(){disarm('timeout');},${REVEAL_FAILSAFE_MS});})();`;

const archivo = Archivo({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  variable: "--font-archivo",
  display: "swap",
});

const title = `${identity.name} — ${identity.role}`;
const description = hero.supporting;

// The share image comes from app/opengraph-image.tsx and the touch icon from
// app/apple-icon.tsx — Next adds their tags automatically, resolved against
// metadataBase.
export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title,
  description,
  alternates: { canonical: "/" },
  openGraph: {
    title,
    description,
    url: site.url,
    siteName: identity.name,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
};

// Structured data so search engines can identify the page as one person's
// portfolio. Only GitHub goes in sameAs: the other social links in content.ts
// are invite/share links with tracking parameters, not canonical profile URLs.
const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: identity.name,
  url: site.url,
  jobTitle: identity.role,
  description,
  address: { "@type": "PostalAddress", addressLocality: "Kharian", addressCountry: "PK" },
  knowsAbout: skills,
  sameAs: social.filter((s) => s.label === "GitHub").map((s) => s.href),
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={archivo.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
        <script dangerouslySetInnerHTML={{ __html: REVEAL_INIT_SCRIPT }} />
        <script
          type="application/ld+json"
          // Escaping "<" keeps any content string from closing the script tag.
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c") }}
        />
      </head>
      <body className="font-display antialiased bg-canvas text-primary">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:bg-accent-fill focus:text-on-accent focus:px-4 focus:py-2"
        >
          Skip to content
        </a>
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
