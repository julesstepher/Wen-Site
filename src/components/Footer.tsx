import { Logo } from "./brand";
import type { Content } from "@/content/pt";

export function Footer({ footer, languages }: { footer: Content["footer"]; languages: Content["nav"]["languages"] }) {
  return (
    <footer className="bg-forest text-white">
      <div className="mx-auto max-w-[1200px] px-6 pb-10 pt-16 lg:px-0">
        <div className="grid gap-12 lg:grid-cols-[1fr_repeat(3,180px)]">
          <div>
            <Logo variant="negative" className="h-10 w-auto" />
            <p className="mt-5 max-w-[320px] text-mint">{footer.signature}</p>
          </div>
          {footer.columns.map((c) => (
            <nav key={c.title} aria-label={c.title}>
              <p className="eyebrow text-mint">{c.title}</p>
              <ul className="mt-4 space-y-3">
                {c.links.map((l) => (
                  <li key={l.label}>
                    <a href={l.href} className="text-white/90 transition-colors hover:text-white">
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <div className="mt-14 flex flex-col gap-4 border-t border-white/15 pt-6 text-sm text-mint sm:flex-row sm:items-center">
          <p className="flex-1">{footer.copyright}</p>
          <a href={footer.privacy.href} className="hover:text-white">
            {footer.privacy.label}
          </a>
          <p>
            <span className="font-semibold text-white">{languages.current}</span>
            {languages.soon.map((l) => (
              <span key={l} className="opacity-60" title={languages.soonLabel}>
                {" "}
                · {l}
              </span>
            ))}
          </p>
        </div>
      </div>
    </footer>
  );
}
