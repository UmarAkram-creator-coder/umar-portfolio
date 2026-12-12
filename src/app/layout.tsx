import type { Metadata } from "next";
import { Archivo } from "next/font/google";
import "./globals.css";
import { identity, hero } from "@/lib/content";
import { MotionProvider } from "@/components/motion/MotionProvider";

// Runs synchronously while the browser parses <head>, before <body> exists,
// so the first paint already uses the right theme. Reads a saved preference
// first, falls back to the OS setting on a first visit.
//
// It must be a plain inline <script>, not next/script: `beforeInteractive`
// only queues the code on self.__next_s for Next's runtime to inject later,
// which is after first paint — that was the cause of the light-mode flash.
const THEME_INIT_SCRIPT = `(function(){try{var t=localStorage.getItem('theme');if(!t){t=window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';}document.documentElement.setAttribute('data-theme',t);}catch(e){}})();`;

const archivo = Archivo({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  variable: "--font-archivo",
  display: "swap",
});

const siteUrl = "https://umarakram.dev";
const title = `${identity.name} — ${identity.role}`;
const description = hero.supporting;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  openGraph: {
    title,
    description,
    url: siteUrl,
    siteName: identity.name,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={archivo.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className="font-display antialiased bg-base text-primary">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:bg-accent focus:text-on-accent focus:px-4 focus:py-2"
        >
          Skip to content
        </a>
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
