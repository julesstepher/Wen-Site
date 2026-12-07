"use client";

import { motion } from "motion/react";
import { useEffect, useState } from "react";
import { CoreIcon, Logo, productColor } from "../brand";
import { Phone, screens } from "../PhoneScreens";
import { Reveal } from "../Reveal";
import type { ptV2 } from "@/content/pt-v2";

type C = typeof ptV2;

function Arrow() {
  return (
    <span aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-1 motion-reduce:transition-none">
      →
    </span>
  );
}

function Facts({ items, className = "" }: { items: readonly { k: string; v: string }[]; className?: string }) {
  return (
    <dl className={className}>
      {items.map((f) => (
        <div key={f.k} className="flex items-baseline justify-between gap-6 border-t border-white/10 py-3.5 text-[15px]">
          <dt className="text-white/55">{f.k}</dt>
          <dd className="text-right font-semibold text-white">{f.v}</dd>
        </div>
      ))}
    </dl>
  );
}

export function V2Header({ nav }: { nav: C["nav"] }) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <header
      className={`sticky top-0 z-50 border-b transition-colors duration-300 ${
        scrolled ? "border-white/10 bg-ink/85 backdrop-blur" : "border-transparent bg-ink"
      }`}
    >
      <div className="mx-auto flex max-w-[1200px] items-center gap-8 px-6 py-4 lg:px-0">
        <a href="#topo" aria-label="wen, voltar ao início">
          <Logo variant="negative" className="h-8 w-auto" />
        </a>
        <nav aria-label="Principal" className="ml-auto hidden gap-8 md:flex">
          {nav.links.map((l) => (
            <a key={l.href} href={l.href} className="text-[15px] font-medium text-white/70 transition-colors hover:text-white">
              {l.label}
            </a>
          ))}
        </nav>
        <span className="hidden text-sm text-white/40 md:inline" aria-label="Idiomas">
          <span className="font-semibold text-white">PT</span> · EN · FR
        </span>
        <a
          href="#contato"
          className="group ml-auto inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-forest transition-colors hover:bg-mint md:ml-0"
        >
          {nav.cta} <Arrow />
        </a>
      </div>
    </header>
  );
}

export function V2Hero({ hero }: { hero: C["hero"] }) {
  const enter = (delay: number) => ({
    initial: { opacity: 0, y: 16 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6, ease: "easeOut" as const, delay },
  });
  const phones = [
    { id: "food" as const, r: -8, x: -130, y: 40, z: 1 },
    { id: "pay" as const, r: 0, x: 0, y: 0, z: 3 },
    { id: "move" as const, r: 8, x: 130, y: 40, z: 2 },
  ];
  return (
    <section id="topo" className="relative overflow-hidden bg-ink text-white">
      {/* Rede da marca ao fundo, bem discreta */}
      <svg className="pointer-events-none absolute -right-40 -top-20 hidden h-[720px] w-[720px] opacity-[0.05] lg:block" viewBox="0 0 96 96" fill="none" aria-hidden="true">
        <g stroke="#E3EFEA" strokeWidth="1.2" strokeLinecap="round">
          <circle cx="48" cy="20" r="10.4" />
          <circle cx="20" cy="72" r="10.4" />
          <circle cx="76" cy="72" r="10.4" />
          <path d="M42.4 28.8L25.6 63.2M53.6 28.8L70.4 63.2M30.4 72H65.6" />
        </g>
      </svg>
      <div className="relative mx-auto grid max-w-[1200px] items-center gap-16 px-6 pb-24 pt-20 lg:grid-cols-[1fr_520px] lg:px-0 lg:pb-32 lg:pt-28">
        <div>
          <motion.p className="eyebrow text-mint" {...enter(0)}>
            {hero.eyebrow}
          </motion.p>
          <motion.h1 className="mt-6 font-display text-[44px] font-bold leading-[1.05] tracking-[-0.02em] sm:text-6xl lg:text-[76px]" {...enter(0.1)}>
            {hero.title}
          </motion.h1>
          <motion.p className="mt-7 max-w-[540px] text-lg leading-relaxed text-white/70" {...enter(0.2)}>
            {hero.text}
          </motion.p>
          <motion.div {...enter(0.3)} className="mt-10">
            <a href="#contato" className="group inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-[15px] font-semibold text-forest transition-colors hover:bg-mint">
              {hero.cta} <Arrow />
            </a>
          </motion.div>
          <motion.div {...enter(0.4)}>
            <Facts items={hero.facts} className="mt-14 max-w-[540px] border-b border-white/10" />
          </motion.div>
        </div>

        <div className="relative hidden h-[620px] lg:block" aria-hidden="true">
          {phones.map((p, i) => {
            const Screen = screens[p.id];
            return (
              <motion.div
                key={p.id}
                className="absolute left-1/2 top-0 origin-bottom"
                style={{ zIndex: p.z, marginLeft: -140 }}
                initial={{ opacity: 0, x: 0, y: 60, rotate: 0 }}
                animate={{ opacity: 1, x: p.x, y: p.y, rotate: p.r }}
                transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.3 + i * 0.12 }}
              >
                <Phone label="">
                  <Screen />
                </Phone>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function V2Strip({ items }: { items: C["company"]["products"] }) {
  const row = [...items, ...items, ...items, ...items];
  return (
    <div className="overflow-hidden border-y border-white/10 bg-ink py-8" aria-label="Marcas da wen">
      <div className="flex w-max animate-[wen-marquee_40s_linear_infinite] gap-16 motion-reduce:animate-none">
        {[...row, ...row].map((p, i) => (
          <span key={i} className="flex items-center gap-3 font-display text-2xl font-semibold text-white/80" aria-hidden={i >= items.length}>
            <CoreIcon product={p.id} className="size-8" />
            {p.name}
          </span>
        ))}
      </div>
    </div>
  );
}

export function V2Apps({ apps }: { apps: C["apps"] }) {
  return (
    <section id="apps" className="bg-ink text-white">
      <div className="mx-auto max-w-[1200px] px-6 py-24 lg:px-0 lg:py-32">
        <Reveal className="max-w-[760px]">
          <p className="eyebrow text-mint">{apps.eyebrow}</p>
          <h2 className="mt-5 font-display text-4xl font-bold leading-[1.1] tracking-[-0.01em] lg:text-5xl">{apps.title}</h2>
        </Reveal>
        <div className="mt-16 space-y-6">
          {apps.items.map((a, i) => {
            const Screen = screens[a.id];
            const color = productColor[a.id];
            return (
              <Reveal key={a.id}>
                <article className="group/card grid overflow-hidden rounded-[32px] border border-white/10 bg-graphite lg:grid-cols-2">
                  <div className={`flex justify-center px-8 pt-12 lg:py-14 ${i % 2 ? "lg:order-2" : ""}`} style={{ background: `${color}1f` }}>
                    <div className="translate-y-6 transition-transform duration-500 group-hover/card:translate-y-2 motion-reduce:transition-none lg:translate-y-0">
                      <Phone label={`Tela do app ${a.name}`}>
                        <Screen />
                      </Phone>
                    </div>
                  </div>
                  <div className="flex flex-col justify-center p-8 lg:p-14">
                    <div className="flex items-center gap-3">
                      <CoreIcon product={a.id} className="size-9" />
                      <h3 className="font-display text-2xl font-semibold">{a.name}</h3>
                    </div>
                    <p className="mt-6 font-display text-3xl font-semibold leading-tight lg:text-[34px]">{a.highlight}</p>
                    <p className="mt-4 text-lg leading-relaxed text-white/65">{a.text}</p>
                    {"note" in a && (
                      <p className="mt-5 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-mint">{a.note}</p>
                    )}
                    <Facts items={a.meta} className="mt-8 border-b border-white/10" />
                    <a
                      href={a.link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group mt-8 inline-flex w-fit items-center gap-2 rounded-full border-[1.5px] border-white/70 px-6 py-3 text-[15px] font-semibold transition-colors hover:bg-white/10"
                    >
                      {a.link.label} <Arrow />
                    </a>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function V2Company({ company }: { company: C["company"] }) {
  return (
    <section id="empresa" className="bg-forest text-white">
      <div className="mx-auto max-w-[1200px] px-6 py-24 lg:px-0 lg:py-32">
        <Reveal>
          <p className="eyebrow text-mint">{company.eyebrow}</p>
          <h2 className="mt-5 font-display text-4xl font-bold leading-[1.1] tracking-[-0.01em] lg:text-5xl">{company.title}</h2>
        </Reveal>
        <div className="mt-14 grid gap-6 lg:grid-cols-[1.1fr_1fr]">
          <Reveal>
            <div className="h-full rounded-[28px] bg-white p-8 text-graphite lg:p-10">
              <div className="flex items-center gap-4 border-b border-mist pb-6">
                <span className="grid size-14 place-items-center rounded-2xl bg-forest">
                  <CoreIcon product="wen" color="#FFFFFF" className="size-8" />
                </span>
                <div>
                  <p className="font-display text-2xl font-bold">{company.card.name}</p>
                  <p className="text-sm text-stone">{company.card.label}</p>
                </div>
              </div>
              <ul className="relative mt-2 pl-7">
                <span className="absolute bottom-10 left-[7px] top-0 w-px bg-mist" aria-hidden="true" />
                {company.products.map((p) => (
                  <li key={p.id} className="relative flex items-center gap-4 py-4">
                    <span className="absolute -left-7 top-1/2 h-px w-5 bg-mist" aria-hidden="true" />
                    <span className="grid size-12 shrink-0 place-items-center rounded-full border border-mist">
                      <CoreIcon product={p.id} className="size-6" />
                    </span>
                    <span>
                      <span className="block font-semibold">{p.name}</span>
                      <span className="block text-sm text-stone">{p.category}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
          <div className="grid gap-6">
            {company.sites.map((s, i) => (
              <Reveal key={s.tag} delay={i * 0.08}>
                <div className="h-full rounded-[28px] border border-white/15 bg-white/[0.06] p-8">
                  <p className="eyebrow text-mint">{s.tag}</p>
                  <p className="mt-3 font-display text-2xl font-semibold">{s.title}</p>
                  <p className="mt-2 text-white/75">{s.text}</p>
                  <Facts items={s.data} className="mt-5" />
                </div>
              </Reveal>
            ))}
          </div>
        </div>
        <Reveal>
          <p className="mt-6 rounded-[20px] border border-white/15 px-6 py-5 text-[15px] leading-relaxed text-mint">{company.notice}</p>
        </Reveal>
      </div>
    </section>
  );
}

export function V2HowWeWork({ how }: { how: C["howWeWork"] }) {
  return (
    <section id="atuacao" className="bg-ink text-white">
      <div className="mx-auto max-w-[1200px] px-6 py-24 lg:px-0 lg:py-32">
        <Reveal className="max-w-[760px]">
          <p className="eyebrow text-mint">{how.eyebrow}</p>
          <h2 className="mt-5 font-display text-4xl font-bold leading-[1.1] tracking-[-0.01em] lg:text-5xl">{how.title}</h2>
        </Reveal>
        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {how.items.map((it, i) => (
            <Reveal key={it.n} delay={i * 0.08}>
              <div className="group h-full rounded-[24px] border border-white/10 bg-graphite p-7 transition-colors duration-300 hover:border-mint/40">
                <p className="font-display text-sm font-semibold text-mint">{it.n}</p>
                <div className="mt-10 h-px w-10 bg-mint/50 transition-all duration-300 group-hover:w-20 motion-reduce:transition-none" />
                <p className="mt-6 font-display text-xl font-semibold">{it.title}</p>
                <p className="mt-3 text-[15px] leading-relaxed text-white/65">{it.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function V2Footer({ footer }: { footer: C["footer"] }) {
  return (
    <footer className="border-t border-white/10 bg-ink text-white">
      <div className="mx-auto max-w-[1200px] px-6 pb-10 pt-16 lg:px-0">
        <div className="grid gap-12 lg:grid-cols-[1fr_repeat(2,200px)]">
          <div>
            <Logo variant="negative" className="h-9 w-auto" />
            <p className="mt-5 max-w-[380px] text-white/60">{footer.text}</p>
          </div>
          {footer.columns.map((c) => (
            <nav key={c.title} aria-label={c.title}>
              <p className="eyebrow text-mint">{c.title}</p>
              <ul className="mt-4 space-y-3">
                {c.links.map((l) => (
                  <li key={l.label}>
                    <a href={l.href} className="text-white/80 transition-colors hover:text-white" {...(l.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <div className="mt-14 flex flex-col gap-4 border-t border-white/10 pt-6 text-sm text-white/50 sm:flex-row sm:items-center">
          <p className="flex-1">{footer.legal}</p>
          <a href="#topo" className="text-white/80 hover:text-white">
            {footer.top} ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
