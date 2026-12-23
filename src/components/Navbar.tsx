"use client";

import { useEffect, useState } from "react";
import { DICTIONARIES, HOME_PATH, type Locale } from "@/lib/i18n";
import { SITE } from "@/lib/site";

export function Navbar({ locale }: { locale: Locale }) {
  const t = DICTIONARIES[locale].nav;
  const other: Locale = locale === "es" ? "en" : "es";
  const LINKS = [
    { href: "#work", label: t.work },
    { href: "#about", label: t.about },
    { href: "#contact", label: t.contact },
  ];

  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-colors duration-300 ${
        scrolled ? "border-b border-border bg-bg/80 backdrop-blur-md" : "border-b border-transparent"
      }`}
    >
      <nav className="page-container flex h-16 items-center justify-between">
        <a href="#top" className="flex items-center gap-2 sm:gap-3" aria-label={t.backToTop}>
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-text font-[family-name:var(--font-display)] text-[13px] font-bold tracking-tight text-bg">
            {SITE.name
              .split(" ")
              .map((word) => word.charAt(0).toUpperCase())
              .slice(0, 2)
              .join("")}
          </span>
          <span className="font-[family-name:var(--font-display)] whitespace-nowrap text-[15px] font-medium text-text">
            {SITE.name}
          </span>
        </a>

        <div className="flex items-center gap-1 sm:gap-2">
          <ul className="hidden items-center gap-1 md:flex">
            {LINKS.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className="whitespace-nowrap rounded-md px-3 py-2 text-sm text-muted transition-colors hover:text-text"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          {/* Cambio de idioma: cada idioma tiene su propia URL ("/" y "/en"). */}
          <a
            href={HOME_PATH[other]}
            hrefLang={other}
            lang={other}
            aria-label={t.switchLabel}
            title={t.switchLabel}
            className="rounded-md border border-border px-2.5 py-1.5 font-mono text-xs text-muted transition-colors hover:border-border-strong hover:text-text"
          >
            {t.switchTo}
          </a>
          <a
            href={`mailto:${SITE.email}`}
            className="ml-1 whitespace-nowrap rounded-md bg-text px-3 py-2 text-sm sm:px-4 font-medium text-bg transition-opacity hover:opacity-85"
          >
            {t.hire}
          </a>
        </div>
      </nav>
    </header>
  );
}
