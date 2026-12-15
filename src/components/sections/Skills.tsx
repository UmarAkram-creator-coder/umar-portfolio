import { skills } from "@/lib/content";
import { Container } from "@/components/primitives/Container";
import { RevealOnScroll } from "@/components/motion/RevealOnScroll";

export function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-heading" className="bg-canvas text-primary">
      <Container className="pb-14 md:pb-20">
        <RevealOnScroll className="flex flex-wrap items-center gap-x-3 gap-y-2">
          <h2 id="skills-heading" className="text-xs uppercase tracking-widest text-tertiary mr-2">Built with</h2>
          {skills.map((s, i) => (
            <span key={s} className="text-sm font-medium uppercase tracking-wide">
              {s}
              {i < skills.length - 1 && <span className="text-tertiary ml-3" aria-hidden="true">/</span>}
            </span>
          ))}
        </RevealOnScroll>
      </Container>
    </section>
  );
}
