"use client";

import { motion, useReducedMotion } from "motion/react";
import { ButtonLink } from "./Button";
import type { Content } from "@/content/pt";

// Supergráfico da wen: o ícone do core ampliado e cortado pela borda,
// em tom sobre o Verde Floresta. Desenha-se uma vez ao carregar.
function Supergraphic() {
  const reduce = useReducedMotion();
  const draw = (delay: number) => ({
    initial: { pathLength: 0 },
    animate: { pathLength: 1 },
    transition: reduce ? { duration: 0 } : { duration: 1.4, ease: "easeInOut" as const, delay },
  });
  return (
    <svg viewBox="0 0 480 480" preserveAspectRatio="xMaxYMid slice" className="absolute inset-0 h-full w-full" fill="none" aria-hidden="true">
      <g stroke="white" strokeOpacity="0.16" strokeWidth="60" strokeLinecap="round" strokeLinejoin="round">
        <motion.path d="M558 236.4C558 279.478 523.078 314.4 480 314.4C436.922 314.4 402 279.478 402 236.4C402 193.322 436.922 158.4 480 158.4C523.078 158.4 558 193.322 558 236.4Z" {...draw(0.2)} />
        <motion.path d="M438 302.4L312 560.4" {...draw(0.8)} />
        <motion.path d="M522 302.4L648 560.4" {...draw(1)} />
      </g>
    </svg>
  );
}

export function Hero({ hero }: { hero: Content["hero"] }) {
  const enter = (delay: number) => ({
    initial: { opacity: 0, y: 16 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6, ease: "easeOut" as const, delay },
  });
  return (
    <section id="topo" className="relative overflow-hidden bg-forest text-white">
      <div className="pointer-events-none absolute inset-y-0 right-0 hidden w-[46%] lg:block">
        <Supergraphic />
      </div>
      <div className="relative mx-auto max-w-[1200px] px-6 py-24 lg:px-0 lg:py-36">
        <div className="max-w-[680px]">
          <motion.p className="eyebrow text-mint" {...enter(0)}>
            {hero.eyebrow}
          </motion.p>
          <motion.h1
            className="mt-6 font-display text-[44px] font-bold leading-[1.08] tracking-[-0.015em] sm:text-6xl lg:text-[72px]"
            {...enter(0.1)}
          >
            {hero.title}
          </motion.h1>
          <motion.p className="mt-7 max-w-[560px] text-lg leading-relaxed text-mint lg:text-xl" {...enter(0.25)}>
            {hero.subtitle}
          </motion.p>
          <motion.div className="mt-10 flex flex-wrap gap-4" {...enter(0.4)}>
            <ButtonLink href={hero.primary.href} variant="light">
              {hero.primary.label}
            </ButtonLink>
            <ButtonLink href={hero.secondary.href} variant="outline-light">
              {hero.secondary.label}
            </ButtonLink>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
