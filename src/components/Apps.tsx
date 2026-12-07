"use client";

import { AnimatePresence, motion, useInView } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { CoreIcon, productColor } from "./brand";
import { Phone, screens } from "./PhoneScreens";
import { Reveal } from "./Reveal";
import type { Content } from "@/content/pt";

type AppItem = Content["apps"]["items"][number];

// No desktop, o celular fica fixo enquanto o texto troca entre os três apps.
// No celular, cada app aparece com a própria tela.
export function Apps({ apps }: { apps: Content["apps"] }) {
  const [active, setActive] = useState<AppItem["id"]>("food");
  const Screen = screens[active];
  const activeItem = apps.items.find((a) => a.id === active)!;

  return (
    <section id="apps" className="bg-sand">
      <div className="mx-auto max-w-[1200px] px-6 py-24 lg:px-0 lg:py-32">
        <Reveal className="max-w-[720px]">
          <p className="eyebrow text-forest">{apps.eyebrow}</p>
          <h2 className="mt-5 font-display text-4xl font-bold leading-[1.12] tracking-[-0.01em] lg:text-5xl">
            {apps.title}
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-stone">{apps.text}</p>
        </Reveal>

        <div className="mt-16 lg:grid lg:grid-cols-[420px_1fr] lg:gap-24">
          <div className="hidden lg:block">
            <div className="sticky top-28 flex h-[640px] items-center justify-center rounded-[32px] bg-white">
              <AnimatePresence mode="wait">
                <motion.div
                  key={active}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.3, ease: "easeOut" }}
                >
                  <Phone label={`Tela do app ${activeItem.name}`}>
                    <Screen />
                  </Phone>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
          <ol className="space-y-16 lg:space-y-0">
            {apps.items.map((item) => (
              <AppStep key={item.id} item={item} active={active === item.id} onActive={() => setActive(item.id)} />
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

function AppStep({ item, active, onActive }: { item: AppItem; active: boolean; onActive: () => void }) {
  const ref = useRef<HTMLLIElement>(null);
  const inView = useInView(ref, { margin: "-45% 0px -45% 0px" });
  useEffect(() => {
    if (inView) onActive();
  }, [inView, onActive]);
  const Screen = screens[item.id];
  const color = productColor[item.id];

  return (
    <li ref={ref} className="lg:flex lg:min-h-[78vh] lg:items-center">
      <div className="mb-8 flex justify-center rounded-[28px] bg-white py-10 lg:hidden">
        <Phone label={`Tela do app ${item.name}`}>
          <Screen />
        </Phone>
      </div>
      <div
        className={`transition-opacity duration-300 lg:border-l-2 lg:pl-10 ${active ? "lg:opacity-100" : "lg:opacity-40"}`}
        style={{ borderColor: active ? color : "#E4E6EE" }}
      >
        <CoreIcon product={item.id} className="size-12" />
        <p className="eyebrow mt-6 text-stone">{item.category}</p>
        <h3 className="mt-2 font-display text-3xl font-semibold">{item.name}</h3>
        <p className="mt-4 max-w-[460px] text-lg leading-relaxed text-stone">{item.description}</p>
        <ul className="mt-6 space-y-2">
          {item.features.map((f) => (
            <li key={f} className="flex items-center gap-3 text-[15px] font-semibold">
              <span className="size-1.5 rounded-full" style={{ background: color }} aria-hidden="true" />
              {f}
            </li>
          ))}
        </ul>
      </div>
    </li>
  );
}
