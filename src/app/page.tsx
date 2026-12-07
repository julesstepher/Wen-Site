import { Apps } from "@/components/Apps";
import { Contact } from "@/components/Contact";
import { Ecosystem } from "@/components/Ecosystem";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Partners } from "@/components/Partners";
import { Values } from "@/components/Values";
import { Why } from "@/components/Why";
import { pt as t } from "@/content/pt";

export default function Home() {
  return (
    <>
      <a
        href="#conteudo"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-white focus:px-4 focus:py-2"
      >
        Pular para o conteúdo
      </a>
      <Header nav={t.nav} />
      <main id="conteudo">
        <Hero hero={t.hero} />
        <Why why={t.why} />
        <Ecosystem eco={t.ecosystem} />
        <Apps apps={t.apps} />
        <Values values={t.values} />
        <Partners partners={t.partners} />
        <Contact contact={t.contact} />
      </main>
      <Footer footer={t.footer} languages={t.nav.languages} />
    </>
  );
}
