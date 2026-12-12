import { projects } from "@/lib/content";
import { Container } from "@/components/primitives/Container";
import { Numeral } from "@/components/primitives/Numeral";
import { ProjectCard } from "./ProjectCard";
import { RevealOnScroll } from "@/components/motion/RevealOnScroll";

export function Work() {
  const [first, second, third] = projects;

  return (
    <section id="work" aria-labelledby="work-heading" className="border-y border-subtle bg-elevated text-primary">
      <Container className="py-20 md:py-32">
        <div className="grid grid-cols-12 gap-x-6 mb-14 md:mb-20">
          <RevealOnScroll x={-30} duration={0.6} className="col-span-12 md:col-span-3">
            <Numeral n={4} boxed />
            <h2 id="work-heading" className="group relative mt-3 md:mt-4 lg:mt-5 inline-block cursor-default text-xs uppercase tracking-widest text-tertiary transition-[transform,color] duration-200 pointer-fine:hover:translate-x-[3px] pointer-fine:hover:text-primary">
              Work
              <span
                aria-hidden="true"
                className="absolute left-0 -bottom-1 h-px w-full origin-left scale-x-0 bg-accent transition-transform duration-200 ease-out pointer-fine:group-hover:scale-x-100"
              />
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

        <div className="grid md:grid-cols-2 gap-x-8 lg:gap-x-12 gap-y-16 md:gap-y-20">
          {first && <ProjectCard project={first} index={0} />}
          {second && <ProjectCard project={second} index={1} />}
          {third && (
            <div className="md:col-span-2">
              <ProjectCard project={third} index={2} featured />
            </div>
          )}
        </div>
      </Container>
    </section>
  );
}
