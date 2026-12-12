import { identity, social } from "@/lib/content";
import { Container } from "@/components/primitives/Container";

export function Footer() {
  return (
    <footer className="border-t border-subtle bg-elevated text-primary">
      <Container className="py-8 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <p className="text-xs uppercase tracking-widest text-tertiary">
          &copy; {new Date().getFullYear()} {identity.name} &mdash; {identity.location}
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
