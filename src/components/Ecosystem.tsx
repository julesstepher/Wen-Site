"use client";

import { motion, useReducedMotion } from "motion/react";
import { CoreIcon, type Product } from "./brand";
import { Reveal } from "./Reveal";
import type { Content } from "@/content/pt";

// A rede da marca: as linhas entre os produtos se desenham ao entrar na tela.
export function Ecosystem({ eco }: { eco: Content["ecosystem"] }) {
  const reduce = useReducedMotion();
  const nodes: { p: Exclude<Product, "wen">; x: number; y: number; top?: boolean }[] = [
    { p: "pay", x: 280, y: 120, top: true },
    { p: "food", x: 120, y: 380 },
    { p: "move", x: 440, y: 380 },
  ];
  const lines = ["M245 175L150 330", "M315 175L410 330", "M185 380H375"];

  return (
    <section id="ecossistema" className="bg-white">
      <div className="mx-auto grid max-w-[1200px] items-center gap-12 px-6 py-24 lg:grid-cols-[1fr_560px] lg:gap-16 lg:px-0 lg:py-32">
        <Reveal>
          <p className="eyebrow text-forest">{eco.eyebrow}</p>
          <h2 className="mt-5 font-display text-4xl font-bold leading-[1.12] tracking-[-0.01em] lg:text-5xl">
            {eco.title}
          </h2>
          <p className="mt-6 max-w-[520px] text-lg leading-relaxed text-stone">{eco.text}</p>
        </Reveal>

        <div className="relative mx-auto aspect-[560/500] w-full max-w-[560px]">
          <svg viewBox="0 0 560 500" className="absolute inset-0 h-full w-full" fill="none" aria-hidden="true">
            {lines.map((d, i) => (
                <motion.path
                  key={d}
                  d={d}
                  stroke="#0F3D2E" strokeOpacity="0.45"
                  strokeWidth="3"
                  strokeLinecap="round"
                  initial={{ pathLength: 0, opacity: 0 }}
                  whileInView={{ pathLength: 1, opacity: 1 }}
                  viewport={{ once: true, margin: "0px 0px -20% 0px" }}
                  transition={reduce ? { duration: 0 } : { duration: 0.9, ease: "easeInOut", delay: 0.3 + i * 0.3 }}
                />
            ))}
          </svg>
          {nodes.map(({ p, x, y, top }, i) => {
            const n = eco.nodes[p];
            return (
              <motion.div
                key={p}
                className="absolute flex w-40 -translate-x-1/2 flex-col items-center text-center"
                style={{
                  left: `${(x / 560) * 100}%`,
                  top: `${((top ? y - 108 : y - 60) / 500) * 100}%`,
                }}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.15 }}
              >
                {top && <Label name={n.name} verb={n.verb} />}
                <div className={`grid size-[120px] place-items-center rounded-full border-[1.5px] border-mist bg-white ${top ? "mt-3" : ""}`}>
                  <CoreIcon product={p} className="size-14" />
                </div>
                {!top && (
                  <div className="mt-3">
                    <Label name={n.name} verb={n.verb} />
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Label({ name, verb }: { name: string; verb: string }) {
  return (
    <div>
      <p className="font-semibold text-graphite">{name}</p>
      <p className="text-sm text-stone">{verb}</p>
    </div>
  );
}
