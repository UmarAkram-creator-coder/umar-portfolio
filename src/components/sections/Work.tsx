import { projects } from "@/lib/content";
import { Container } from "@/components/primitives/Container";
import { Numeral } from "@/components/primitives/Numeral";
import { ProjectCard } from "./ProjectCard";
import { RevealOnScroll } from "@/components/motion/RevealOnScroll";

export function Work() {
  const [first, second, third, fourth] = projects;

  return (
    <section id="work" aria-labelledby="work-heading" className="border-y border-subtle bg-elevated text-primary">
      <Container className="py-20 md:py-32">
        <div className="grid grid-cols-12 gap-x-6 mb-14 md:mb-20">
          <RevealOnScroll x={-30} duration={0.6} className="col-span-12 md:col-span-3">
            <Numeral n={4} boxed />
            <h2 id="work-heading" className="mt-3 md:mt-4 lg:mt-5 inline-block text-xs uppercase tracking-widest text-tertiary">
              Work
            </h2>
          </RevealOnScroll>
          <RevealOnScroll
            y={30}
            delay={0.1}
            duration={0.6}
            className="col-span-12 md:col-span-6 md:col-start-5"
          >
            <p className="text-2xl md:text-4xl font-medium leading-snug balance mt-6 md:mt-0 text-primary">
              Selected work, presented as a gallery
            </p>
          </RevealOnScroll>
        </div>

        {/* Cards 01 and 02 pair up from lg, not md. Their titles and numerals
            step up to the md type tier at 768px, and in a half-width column
            (320px at 768) the "01" + "PORTFOLIO" row needs 391px: an unbreakable
            word, so it spilled under the "02". From 768 to 1023 they stack at
            full width (672px+); the lg pair has 440px+ per card. */}
        <div className="grid lg:grid-cols-2 gap-x-8 lg:gap-x-12 gap-y-16 md:gap-y-20">
          {first && <ProjectCard project={first} index={0} />}
          {second && <ProjectCard project={second} index={1} />}
          {third && (
            <div className="lg:col-span-2">
              <ProjectCard project={third} index={2} wide />
            </div>
          )}
          {fourth && (
            <div className="lg:col-span-2">
              <ProjectCard project={fourth} index={3} featured />
            </div>
          )}
        </div>
      </Container>
    </section>
  );
}
