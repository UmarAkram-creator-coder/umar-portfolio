import { identity, social } from "@/lib/content";
import { Container } from "@/components/primitives/Container";

// The page is prerendered at build time, so a year computed here is frozen
// until the next deploy. The span carries the build year as a no-JS fallback,
// and the inline script right after it swaps in the visitor's current year
// while the HTML is parsed — before paint, with no client component.
// suppressHydrationWarning lets React keep that corrected text.
const YEAR_SCRIPT = `(function(){var e=document.getElementById("copyright-year");if(e)e.textContent=String(new Date().getFullYear())})()`;

export function Footer() {
  return (
    <footer className="border-t border-subtle bg-elevated text-primary">
      <Container className="py-8 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <p className="text-xs uppercase tracking-widest text-tertiary">
          &copy;{" "}
          <span id="copyright-year" suppressHydrationWarning>
            {new Date().getFullYear()}
          </span>
          <script dangerouslySetInnerHTML={{ __html: YEAR_SCRIPT }} /> {identity.name} &mdash;{" "}
          {identity.location}
        </p>
        <div className="flex flex-wrap gap-x-6 gap-y-2">
          {social.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block text-xs uppercase tracking-widest text-tertiary transition-[color,transform] duration-200 ease-out hover:text-primary pointer-fine:hover:-translate-y-[2px]"
            >
              {s.label}
            </a>
          ))}
        </div>
      </Container>
    </footer>
  );
}
