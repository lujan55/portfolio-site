import Link from "next/link";
import { SITE } from "@/lib/site";

export function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-6 py-8 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {new Date().getFullYear()} {SITE.name} · {SITE.role}
        </p>
        <div className="flex items-center gap-6">
          <Link href="/lab" className="hover:text-text">Lab</Link>
          <a href={SITE.github.url} target="_blank" rel="noreferrer" className="hover:text-text">GitHub</a>
          <a href="#top" className="hover:text-text">Back to top ↑</a>
        </div>
      </div>
      <p className="pb-8 text-center font-mono text-[11px] text-muted-dim">
        Built with Next.js, TypeScript, Tailwind, GSAP and Sanity.
      </p>
    </footer>
  );
}
