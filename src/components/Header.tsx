"use client";

import { useEffect, useState } from "react";
import { Logo } from "./brand";
import { ButtonLink } from "./Button";
import type { Content } from "@/content/pt";

export function Header({ nav }: { nav: Content["nav"] }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-[background-color,box-shadow,padding] duration-300 ${
        scrolled ? "bg-sand/90 py-3 shadow-[0_1px_0_#E4E6EE] backdrop-blur" : "bg-sand py-5"
      }`}
    >
      <div className="mx-auto flex max-w-[1200px] items-center gap-8 px-6 lg:px-0">
        <a href="#topo" aria-label="wen, voltar ao início" className="shrink-0">
          <Logo className="h-9 w-auto" />
        </a>
        <nav aria-label="Principal" className="ml-auto hidden items-center gap-8 lg:flex">
          {nav.links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-[15px] font-semibold text-graphite transition-colors hover:text-forest"
            >
              {l.label}
            </a>
          ))}
        </nav>
        <div className="hidden items-center gap-2 text-sm text-stone lg:flex" aria-label="Idiomas">
          <span className="font-semibold text-forest" aria-current="true">
            {nav.languages.current}
          </span>
          {nav.languages.soon.map((l) => (
            <span key={l} title={nav.languages.soonLabel} className="opacity-50">
              · {l}
            </span>
          ))}
        </div>
        <div className="ml-auto hidden lg:ml-0 lg:block">
          <ButtonLink href="#contato">{nav.cta}</ButtonLink>
        </div>
        <button
          type="button"
          className="ml-auto rounded-full border border-forest/20 px-4 py-2 text-sm font-semibold text-forest lg:hidden"
          aria-expanded={open}
          aria-controls="menu-mobile"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? "Fechar" : "Menu"}
        </button>
      </div>
      {open && (
        <nav id="menu-mobile" aria-label="Principal" className="border-t border-mist bg-sand px-6 py-4 lg:hidden">
          <ul className="flex flex-col gap-3">
            {[...nav.links, { label: nav.cta, href: "#contato" }].map((l) => (
              <li key={l.label}>
                <a href={l.href} onClick={() => setOpen(false)} className="block py-1 font-semibold text-graphite">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
