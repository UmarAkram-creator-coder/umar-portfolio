import { contact, hero, identity } from "@/lib/content";
import { Container } from "@/components/primitives/Container";
import { Numeral } from "@/components/primitives/Numeral";
import { RevealOnScroll } from "@/components/motion/RevealOnScroll";
import { Button } from "@/components/primitives/Button";

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-heading" className="bg-base text-primary">
      <Container className="py-24 md:py-40">
        <RevealOnScroll x={-30} duration={0.6} className="flex items-center gap-3 md:gap-4 lg:gap-5 mb-10 md:mb-14">
          <Numeral n={5} boxed />
          <h2 id="contact-heading" className="group relative inline-block cursor-default text-xs uppercase tracking-widest text-tertiary transition-[transform,color] duration-300 pointer-fine:hover:translate-x-[3px] pointer-fine:hover:text-primary">
            Contact
            <span
              aria-hidden="true"
              className="absolute left-0 -bottom-1 h-px w-full origin-left scale-x-0 bg-accent transition-transform duration-300 pointer-fine:group-hover:scale-x-100"
            />
          </h2>
        </RevealOnScroll>

        <p className="font-black uppercase leading-[0.86] tracking-tight text-[13vw] sm:text-7xl md:text-8xl lg:text-9xl balance max-w-5xl">
          <RevealOnScroll as="span" delay={0.1} duration={0.6} y={30} className="group relative inline-block cursor-default">
            <span className="inline-block transition-transform duration-500 ease-[cubic-bezier(0.4,0,0.2,1)] pointer-fine:group-hover:translate-x-[4px]">
              Let&rsquo;s Build
            </span>
            <span className="absolute left-0 bottom-[6%] h-[3px] w-20 origin-left scale-x-0 bg-accent opacity-0 transition-[transform,opacity] duration-500 ease-[cubic-bezier(0.4,0,0.2,1)] pointer-fine:group-hover:scale-x-100 pointer-fine:group-hover:opacity-100" />
          </RevealOnScroll>{" "}
          <br />
          <RevealOnScroll as="span" delay={0.2} duration={0.6} y={30} className="group relative inline-block cursor-default">
            <span className="inline-block transition-transform duration-500 ease-[cubic-bezier(0.4,0,0.2,1)] pointer-fine:group-hover:translate-x-[4px]">
              Something Good
            </span>
            <span className="absolute left-0 bottom-[6%] h-[3px] w-20 origin-left scale-x-0 bg-accent opacity-0 transition-[transform,opacity] duration-500 ease-[cubic-bezier(0.4,0,0.2,1)] pointer-fine:group-hover:scale-x-100 pointer-fine:group-hover:opacity-100" />
          </RevealOnScroll>
        </p>

        <RevealOnScroll delay={0.34} className="mt-8 max-w-lg">
          <p className="text-sm md:text-base text-secondary leading-relaxed">
            {hero.availability} &mdash; I typically respond {contact.responseTime.toLowerCase()}.
          </p>
        </RevealOnScroll>

        <RevealOnScroll delay={0.44} className="mt-10">
          <Button href={`mailto:${contact.email}`}>Start a Project</Button>
        </RevealOnScroll>

        <RevealOnScroll delay={0.54} className="mt-14 border-t border-subtle pt-10 flex flex-col gap-4">
          <a
            href={`mailto:${contact.email}`}
            className="group relative flex items-baseline justify-between text-2xl md:text-4xl font-bold normal-case tracking-tight border-b border-subtle pb-4 transition-[color,transform] duration-300 hover:text-accent pointer-fine:hover:translate-x-[3px]"
          >
            <span>{contact.email}</span>
            <span aria-hidden="true" className="text-sm opacity-0 transition-opacity pointer-fine:group-hover:opacity-100">
              &rarr;
            </span>
            <span className="absolute left-0 -bottom-px h-[2px] w-full origin-left scale-x-0 bg-accent transition-transform duration-400 ease-[cubic-bezier(0.4,0,0.2,1)] pointer-fine:group-hover:scale-x-100" />
          </a>
          <a
            href={`tel:${contact.phone}`}
            className="group relative flex items-baseline justify-between text-2xl md:text-4xl font-bold uppercase tracking-tight py-2 -my-2 transition-[color,transform] duration-300 hover:text-accent pointer-fine:hover:translate-x-[3px]"
          >
            <span>{contact.phone}</span>
            <span aria-hidden="true" className="text-sm opacity-0 transition-opacity pointer-fine:group-hover:opacity-100">
              &rarr;
            </span>
            <span className="absolute left-0 bottom-0 h-[2px] w-full origin-left scale-x-0 bg-accent transition-transform duration-400 ease-[cubic-bezier(0.4,0,0.2,1)] pointer-fine:group-hover:scale-x-100" />
          </a>
        </RevealOnScroll>

        <RevealOnScroll delay={0.66} className="group mt-14 flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center border-2 border-strong font-black text-sm tabular transition-[color,border-color,transform] duration-300 group-hover:border-accent group-hover:text-accent pointer-fine:group-hover:-rotate-6">
            UA
          </span>
          <span className="text-xs uppercase tracking-widest text-tertiary">{identity.name}</span>
        </RevealOnScroll>
      </Container>
    </section>
  );
}
