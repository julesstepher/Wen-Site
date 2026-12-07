"use client";

import { AnimatePresence, motion } from "motion/react";
import { useId, useState } from "react";
import { CoreIcon } from "./brand";
import { Reveal } from "./Reveal";
import type { Content } from "@/content/pt";

export function Values({ values }: { values: Content["values"] }) {
  const [open, setOpen] = useState(1); // "Confiança visível" abre por padrão
  const baseId = useId();
  const current = values.items[open];

  return (
    <section id="como-trabalhamos" className="bg-mint">
      <div className="mx-auto max-w-[1200px] px-6 py-24 lg:px-0 lg:py-32">
        <Reveal>
          <p className="eyebrow text-forest">{values.eyebrow}</p>
          <h2 className="mt-5 font-display text-4xl font-bold leading-[1.12] tracking-[-0.01em] lg:text-5xl">
            {values.title}
          </h2>
          <p className="mt-4 text-lg text-stone">{values.hint}</p>
        </Reveal>

        <div className="mt-14 grid gap-12 lg:grid-cols-[1fr_440px] lg:gap-20">
          <ul>
            {values.items.map((v, i) => {
              const isOpen = open === i;
              const panelId = `${baseId}-p${i}`;
              return (
                <li key={v.title} className={isOpen ? "my-2 overflow-hidden rounded-[20px] bg-white" : ""}>
                  <h3>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpen(i)}
                      className={`flex w-full items-start gap-6 text-left transition-colors duration-200 ${
                        isOpen
                          ? "px-7 pt-6"
                          : "border-b border-forest/20 py-6 hover:text-forest"
                      }`}
                    >
                      <span className={`eyebrow pt-2 ${isOpen ? "text-forest" : "text-stone"}`}>0{i + 1}</span>
                      <span
                        className={`flex-1 font-display font-semibold ${isOpen ? "text-[28px] text-forest" : "text-2xl"}`}
                      >
                        {v.title}
                      </span>
                      <span aria-hidden="true" className={`pt-1 text-2xl ${isOpen ? "text-forest" : "text-stone"}`}>
                        {isOpen ? "–" : "+"}
                      </span>
                    </button>
                  </h3>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={panelId}
                        role="region"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: "easeOut" }}
                        className="overflow-hidden"
                      >
                        <p className="px-7 pb-6 pl-[76px] pt-2 text-[17px] text-stone">{v.text}</p>
                        <div className="px-7 pb-7 lg:hidden">
                          <Example index={i} caption={v.caption} />
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>
              );
            })}
          </ul>

          <div className="hidden lg:block">
            <div className="sticky top-28">
              <p className="eyebrow text-forest">{values.inPractice}</p>
              <AnimatePresence mode="wait">
                <motion.div
                  key={open}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.25 }}
                  className="mt-5"
                >
                  <Example index={open} caption={current.caption} />
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// Exemplos de cada valor nos produtos (rascunho, revisar com o time).
function Example({ index, caption }: { index: number; caption: string }) {
  return (
    <figure>
      <div className="rounded-[28px] bg-white p-8 shadow-[0_20px_40px_-30px_rgba(15,61,46,0.35)] lg:shadow-none">
        {index === 0 && (
          <div>
            <p className="font-display text-2xl font-semibold">Bonswa, Rose</p>
            <p className="mt-2 text-sm text-stone">Preços em gourdes · funciona com internet fraca</p>
            <div className="mt-6 flex flex-wrap gap-2">
              {["Kreyòl", "Français", "English", "Português"].map((l, i) => (
                <span
                  key={l}
                  className={`rounded-full px-3.5 py-1.5 text-sm font-medium ${
                    i === 0 ? "bg-forest text-white" : "bg-mist text-graphite"
                  }`}
                >
                  {l}
                </span>
              ))}
            </div>
          </div>
        )}
        {index === 1 && (
          <div>
            <p className="font-display text-[22px] font-semibold">Enviar para Rose Antoine</p>
            <dl className="mt-4">
              {[
                ["Valor", "HTG 1.000,00"],
                ["Taxa", "HTG 25,00"],
                ["Chega", "Agora"],
                ["Total", "HTG 1.025,00"],
              ].map(([k, v]) => (
                <div key={k} className="flex justify-between border-b border-mist py-3 text-[15px] last:border-0">
                  <dt className={k === "Total" ? "font-semibold" : "text-stone"}>{k}</dt>
                  <dd className={`font-semibold ${k === "Taxa" ? "text-pay" : ""}`}>{v}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-4 rounded-full bg-forest py-3.5 text-center text-[15px] font-semibold text-white">
              Confirmar e enviar
            </div>
          </div>
        )}
        {index === 2 && (
          <ol className="space-y-5">
            {(
              [
                ["food", "Pedido na WenFood", "Lakay Kitchen · 2 pratos"],
                ["move", "Entrega pela WenMove", "Moto · chega em 18 min"],
                ["pay", "Pago com WenPay", "HTG 850 · taxa mostrada antes"],
              ] as const
            ).map(([p, t, s]) => (
              <li key={p} className="flex items-center gap-4">
                <span className="grid size-12 shrink-0 place-items-center rounded-full border border-mist">
                  <CoreIcon product={p} className="size-6" />
                </span>
                <span>
                  <span className="block font-semibold">{t}</span>
                  <span className="block text-sm text-stone">{s}</span>
                </span>
              </li>
            ))}
          </ol>
        )}
        {(index === 3 || index === 4) && (
          <div className="space-y-4">
            <div>
              <p className="eyebrow text-stone">Em vez de</p>
              <p className="mt-2 rounded-2xl bg-mist px-4 py-3 text-[15px] text-stone line-through decoration-stone/50">
                {index === 3 ? "Erro 402: saldo insuficiente." : "Preencha os campos obrigatórios."}
              </p>
            </div>
            <div>
              <p className="eyebrow text-forest">Preferimos</p>
              <p className="mt-2 rounded-2xl bg-forest px-4 py-3 text-[15px] font-semibold text-white">
                {index === 3 ? "Falta um pouco de saldo. Quer adicionar agora?" : "Só falta seu telefone para continuar."}
              </p>
            </div>
          </div>
        )}
      </div>
      <figcaption className="mt-4 text-[15px] text-stone">{caption}</figcaption>
    </figure>
  );
}
