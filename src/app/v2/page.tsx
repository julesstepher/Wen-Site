import type { Metadata } from "next";
import { Contact } from "@/components/Contact";
import { V2Apps, V2Company, V2Footer, V2Header, V2Hero, V2HowWeWork, V2Strip } from "@/components/v2/V2Sections";
import { pt } from "@/content/pt";
import { ptV2 as t } from "@/content/pt-v2";

export const metadata: Metadata = {
  title: "wen · Versão teste (v2)",
  robots: { index: false, follow: false },
};

// Versão teste: proposta alternativa no estilo do wencorporate.com atual.
export default function V2() {
  return (
    <div className="bg-ink">
      <V2Header nav={t.nav} />
      <main id="conteudo">
        <V2Hero hero={t.hero} />
        <V2Strip items={t.company.products} />
        <V2Apps apps={t.apps} />
        <V2Company company={t.company} />
        <V2HowWeWork how={t.howWeWork} />
        <Contact contact={pt.contact} dark />
      </main>
      <V2Footer footer={t.footer} />
    </div>
  );
}
