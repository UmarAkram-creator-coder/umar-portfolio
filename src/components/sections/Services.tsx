"use client";

import { motion } from "framer-motion";
import { services } from "@/lib/content";
import { Container } from "@/components/primitives/Container";
import { Numeral } from "@/components/primitives/Numeral";
import { RevealOnScroll } from "@/components/motion/RevealOnScroll";

export function Services() {
  return (
    <section id="services" aria-labelledby="services-heading" className="bg-base text-primary">
      <Container className="py-20 md:py-32">
        <div className="grid grid-cols-12 gap-x-6 mb-14 md:mb-20">
          <RevealOnScroll x={-30} duration={0.6} className="col-span-12 md:col-span-3">
            <Numeral n={3} boxed />
            <h2 id="services-heading" className="group relative mt-3 md:mt-4 lg:mt-5 inline-block cursor-default text-xs uppercase tracking-widest text-tertiary transition-[transform,color] duration-200 pointer-fine:hover:translate-x-[3px] pointer-fine:hover:text-primary">
              Services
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
            <p className="text-2xl md:text-4xl font-medium leading-snug balance mt-6 md:mt-0">
              What I can help with
            </p>
          </RevealOnScroll>
        </div>

        <div className="border-t border-strong">
          {services.map((s, i) => {
            const rowDelay = 0.15 + i * 0.08;
            return (
              <div
                key={s.name}
                className="group relative grid grid-cols-12 gap-x-6 items-baseline py-7 md:py-9 border-b border-subtle transition-[transform,color,border-color,background-color] duration-200 ease-out hover:border-accent pointer-fine:hover:bg-elevated pointer-fine:hover:translate-x-[8px]"
              >
                <motion.span
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ duration: 0.5, delay: rowDelay, ease: [0.22, 1, 0.36, 1] }}
                  className="col-span-2 md:col-span-1"
                >
                  <span className="tabular text-sm text-accent transition-[color,transform] duration-[400ms] pointer-fine:group-hover:text-accent-hover">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </motion.span>
                <motion.h3
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ duration: 0.5, delay: rowDelay + 0.05, ease: [0.22, 1, 0.36, 1] }}
                  className="col-span-10 md:col-span-4 text-2xl md:text-4xl font-bold uppercase tracking-tight"
                >
                  <span className="relative inline-block">
                    {s.name}
                    <span
                      aria-hidden="true"
                      className="absolute left-0 -bottom-1 h-[3px] w-10 origin-left scale-x-0 bg-accent opacity-0 transition-[transform,opacity] duration-500 delay-[30ms] ease-[cubic-bezier(0.4,0,0.2,1)] pointer-fine:group-hover:scale-x-100 pointer-fine:group-hover:opacity-100"
                    />
                  </span>
                </motion.h3>
                <motion.p
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ duration: 0.5, delay: rowDelay + 0.1 }}
                  className="hidden md:block col-span-7"
                >
                  <span className="inline-block text-sm leading-relaxed text-secondary transition-colors duration-200 group-hover:text-primary">
                    {s.description}
                  </span>
                </motion.p>
                <span
                  aria-hidden="true"
                  className="hidden md:block absolute right-0 top-1/2 -translate-y-1/2 translate-x-[-4px] text-accent opacity-0 transition-[opacity,transform] duration-300 pointer-fine:group-hover:opacity-100 pointer-fine:group-hover:translate-x-0"
                >
                  &rarr;
                </span>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
