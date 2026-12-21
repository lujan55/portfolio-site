"use client";

import { useEffect, useState } from "react";
import { SITE } from "@/lib/site";

const LINKS = [
  { href: "#work", label: "Work" },
  { href: "#about", label: "About" },
  { href: "#contact", label: "Contact" },
];

export function Navbar() {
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
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <a href="#top" className="flex items-center gap-3" aria-label="Back to top">
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-text font-[family-name:var(--font-display)] text-[13px] font-bold tracking-tight text-bg">
            {SITE.name
              .split(" ")
              .map((word) => word.charAt(0).toUpperCase())
              .slice(0, 2)
              .join("")}
          </span>
          <span className="font-[family-name:var(--font-display)] text-[15px] font-medium text-text">
            {SITE.name}
          </span>
        </a>

        <div className="flex items-center gap-1 sm:gap-2">
          <ul className="hidden items-center gap-1 sm:flex">
            {LINKS.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className="rounded-md px-3 py-2 text-sm text-muted transition-colors hover:text-text"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href={`mailto:${SITE.email}`}
            className="ml-2 rounded-md bg-text px-4 py-2 text-sm font-medium text-bg transition-opacity hover:opacity-85"
          >
            Hire me
          </a>
        </div>
      </nav>
    </header>
  );
}
