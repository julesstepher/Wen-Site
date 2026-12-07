"use client";

import { motion } from "motion/react";
import { Reveal } from "./Reveal";
import type { Content } from "@/content/pt";

export function Why({ why }: { why: Content["why"] }) {
  const item = (delay: number) => ({
    initial: { opacity: 0, x: -12 },
    whileInView: { opacity: 1, x: 0 },
    viewport: { once: true, margin: "0px 0px -10% 0px" },
    transition: { duration: 0.45, ease: "easeOut" as const, delay },
  });

  return (
    <section id="sobre" className="bg-sand">
      <div className="mx-auto max-w-[1200px] px-6 py-24 lg:px-0 lg:py-32">
        <Reveal>
          <p className="eyebrow text-forest">{why.eyebrow}</p>
          <h2 className="mt-6 max-w-[1080px] font-display text-4xl font-bold leading-[1.1] tracking-[-0.015em] sm:text-5xl lg:text-[64px]">
            {why.statement}
          </h2>
        </Reveal>

        <div className="mt-16 grid gap-12 lg:mt-20 lg:grid-cols-[1fr_340px] lg:items-end lg:gap-16">
          <div className="grid overflow-hidden rounded-[28px] sm:grid-cols-2">
            <div className="bg-white p-8 lg:p-10">
              <p className="eyebrow text-stone">{why.today.label}</p>
              <ul className="mt-6">
                {why.today.items.map((t, i) => (
                  <motion.li key={t} className="flex gap-4 border-t border-mist py-4" {...item(i * 0.12)}>
                    <span className="eyebrow pt-1 text-stone">0{i + 1}</span>
                    <span className="text-[17px] font-semibold text-graphite">{t}</span>
                  </motion.li>
                ))}
              </ul>
            </div>
            <div className="bg-forest p-8 text-white lg:p-10">
              <p className="eyebrow text-mint">{why.withWen.label}</p>
              <ul className="mt-6">
                {why.withWen.items.map((t, i) => (
                  <motion.li key={t} className="flex gap-4 border-t border-mint/30 py-4" {...item(0.5 + i * 0.12)}>
                    <span className="eyebrow pt-1 text-mint">0{i + 1}</span>
                    <span className="text-[17px] font-semibold">{t}</span>
                  </motion.li>
                ))}
              </ul>
            </div>
          </div>
          <Reveal className="space-y-5 text-[17px] leading-relaxed">
            <p>{why.text[0]}</p>
            <p className="text-stone">{why.text[1]}</p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
