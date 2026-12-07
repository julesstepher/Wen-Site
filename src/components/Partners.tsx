import { ButtonLink } from "./Button";
import { Reveal } from "./Reveal";
import type { Content } from "@/content/pt";

export function Partners({ partners }: { partners: Content["partners"] }) {
  return (
    <section id="investidores" className="bg-forest text-white">
      <div className="mx-auto max-w-[1200px] px-6 py-24 lg:px-0 lg:py-32">
        <Reveal>
          <p className="eyebrow text-mint">{partners.eyebrow}</p>
          <h2 className="mt-5 max-w-[860px] font-display text-4xl font-bold leading-[1.12] tracking-[-0.01em] lg:text-5xl">
            {partners.title}
          </h2>
        </Reveal>
        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {partners.cards.map((c, i) => (
            <Reveal key={c.id} delay={i * 0.08}>
              <article
                id={c.id}
                className="flex h-full flex-col rounded-[24px] border border-white/15 bg-white/[0.06] p-10 transition-colors duration-300 hover:bg-white/[0.09] lg:p-12"
              >
                <h3 className="font-display text-[28px] font-semibold">{c.title}</h3>
                <p className="mt-4 flex-1 text-lg leading-relaxed text-mint">{c.text}</p>
                <div className="mt-8">
                  <ButtonLink href="#contato" variant={i === 0 ? "light" : "outline-light"}>
                    {c.cta}
                  </ButtonLink>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
