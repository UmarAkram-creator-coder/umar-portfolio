"use client";

import { m } from "framer-motion";
import { services } from "@/lib/content";
import { Container } from "@/components/primitives/Container";
import { Numeral } from "@/components/primitives/Numeral";
import { RevealOnScroll } from "@/components/motion/RevealOnScroll";

export function Services() {
  return (
    <section id="services" aria-labelledby="services-heading" className="bg-canvas text-primary">
      <Container className="py-20 md:py-32">
        <div className="grid grid-cols-12 gap-x-6 mb-14 md:mb-20">
          <RevealOnScroll x={-30} duration={0.6} className="col-span-12 md:col-span-3">
            <Numeral n={3} boxed />
            <h2 id="services-heading" className="mt-3 md:mt-4 lg:mt-5 inline-block text-xs uppercase tracking-widest text-tertiary">
              Services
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
            // Row reveals wait until the row is 80px into the viewport
            // vertically. The margin must be vertical-only: a single "-80px"
            // shrinks the observer's root on the left and right too, and the
            // numeral column sits inside that 80px left band (it starts at
            // 24-48px, minus its -20px entrance offset) below ~1024px, so it
            // never registered as in view and stayed at opacity 0.
            return (
              <div
                key={s.name}
                className="group relative grid grid-cols-12 gap-x-6 items-baseline py-7 md:py-9 border-b border-subtle transition-[transform,color,border-color,background-color] duration-200 ease-out hover:border-accent pointer-fine:hover:bg-elevated pointer-fine:hover:translate-x-[8px]"
              >
                <m.span
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-80px 0px" }}
                  transition={{ duration: 0.5, delay: rowDelay, ease: [0.22, 1, 0.36, 1] }}
                  className="col-span-2 md:col-span-1"
                  // Shown in its resting state if the animation system never
                  // starts, JavaScript off included (globals.css).
                  data-reveal=""
                >
                  <span className="tabular text-sm text-accent transition-[color,transform] duration-[400ms] pointer-fine:group-hover:text-accent-hover">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </m.span>
                <m.h3
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-80px 0px" }}
                  transition={{ duration: 0.5, delay: rowDelay + 0.05, ease: [0.22, 1, 0.36, 1] }}
                  // Title/description split: 6/5 columns from md, the original
                  // 4/7 from xl. At 36px the longest single word, IMPLEMENTATION,
                  // is ~316px and cannot wrap; four columns are only 208px at
                  // 768 and 293px at 1024, so it ran into the description.
                  // Six columns are 324px at 768, and four are 379px+ from 1280.
                  className="col-span-10 md:col-span-6 xl:col-span-4 text-2xl md:text-4xl font-bold uppercase tracking-tight"
                  data-reveal=""
                >
                  <span className="relative inline-block">
                    {s.name}
                    <span
                      aria-hidden="true"
                      className="absolute left-0 -bottom-1 h-[3px] w-10 origin-left scale-x-0 bg-accent opacity-0 transition-[transform,opacity] duration-500 delay-[30ms] ease-[cubic-bezier(0.4,0,0.2,1)] pointer-fine:group-hover:scale-x-100 pointer-fine:group-hover:opacity-100"
                    />
                  </span>
                </m.h3>
                <m.p
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true, margin: "-80px 0px" }}
                  transition={{ duration: 0.5, delay: rowDelay + 0.1 }}
                  // Mobile: its own line under the title, aligned with it
                  // (columns 3-12). From md it sits beside the title as before.
                  className="col-span-10 col-start-3 mt-3 md:col-span-5 md:col-start-auto md:mt-0 xl:col-span-7"
                  data-reveal=""
                >
                  <span className="inline-block text-sm leading-relaxed text-secondary transition-colors duration-200 group-hover:text-primary">
                    {s.description}
                  </span>
                </m.p>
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
