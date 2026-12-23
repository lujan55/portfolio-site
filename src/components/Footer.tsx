import Link from "next/link";
import { DICTIONARIES, type Locale } from "@/lib/i18n";
import { SITE } from "@/lib/site";

export function Footer({ locale }: { locale: Locale }) {
  const d = DICTIONARIES[locale];
  return (
    <footer className="border-t border-border">
      <div className="page-container flex flex-col gap-4 py-8 text-sm text-muted md:flex-row md:items-center md:justify-between">
        <p>
          © {new Date().getFullYear()} {SITE.name} · {d.role}
        </p>
        <div className="flex items-center gap-6 whitespace-nowrap">
          <Link href="/lab" className="hover:text-text">Lab</Link>
          <a href={SITE.github.url} target="_blank" rel="noreferrer" className="hover:text-text">GitHub</a>
          <a href="#top" className="hover:text-text">{d.footer.backToTop}</a>
        </div>
      </div>
      <p className="pb-8 text-center font-mono text-[11px] text-muted-dim">
        {d.footer.builtWith}
      </p>
    </footer>
  );
}
