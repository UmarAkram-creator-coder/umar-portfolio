"use client";

import { motion } from "framer-motion";
import { about, identity, hero } from "@/lib/content";
import { Container } from "@/components/primitives/Container";
import { Numeral } from "@/components/primitives/Numeral";
import { RevealOnScroll } from "@/components/motion/RevealOnScroll";

export function About() {
  const [mainStatement, ...supporting] = about.paragraphs;

  return (
    <section id="about" aria-labelledby="about-heading" className="border-y border-subtle bg-elevated text-primary">
      <Container className="py-20 md:py-32">
        <div className="grid grid-cols-12 gap-x-6">
          <RevealOnScroll x={-30} duration={0.6} className="col-span-12 md:col-span-3">
            <Numeral n={2} boxed />
            <h2 id="about-heading" className="group relative mt-3 md:mt-4 lg:mt-5 inline-block cursor-default text-xs uppercase tracking-widest text-tertiary transition-[transform,color] duration-300 pointer-fine:hover:translate-x-[3px] pointer-fine:hover:text-primary">
              About
              <span
                aria-hidden="true"
                className="absolute left-0 -bottom-1 h-px w-full origin-left scale-x-0 bg-accent transition-transform duration-300 pointer-fine:group-hover:scale-x-100"
              />
            </h2>
            <dl className="mt-8 space-y-4 text-xs uppercase tracking-wide">
              <div>
                <dt className="text-tertiary">Based in</dt>
                <dd className="mt-0.5">{identity.location}</dd>
              </div>
              <div>
                <dt className="text-tertiary">Status</dt>
                <dd className="mt-0.5 text-accent font-bold">{hero.availability}</dd>
              </div>
            </dl>
          </RevealOnScroll>

          <div className="col-span-12 md:col-span-8 md:col-start-5 mt-10 md:mt-0">
            {mainStatement && (
              <motion.p
                initial={{ opacity: 0, y: 30, filter: "blur(4px)", clipPath: "inset(0 0 100% 0)" }}
                whileInView={{ opacity: 1, y: 0, filter: "blur(0px)", clipPath: "inset(0 0 0% 0)" }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="text-3xl md:text-5xl font-medium leading-[1.1] balance mb-10 text-primary"
              >
                {mainStatement}
              </motion.p>
            )}
            {supporting.map((p, i) => (
              <RevealOnScroll key={i} delay={0.2 + i * 0.1} duration={0.6} y={30}>
                <p className="text-base md:text-lg text-secondary leading-relaxed max-w-2xl">{p}</p>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
