"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { DICTIONARIES, type Locale } from "@/lib/i18n";
import { SITE, whatsappUrl } from "@/lib/site";
import { ArrowDownIcon, ArrowUpRightIcon, GitHubIcon, LinkedInIcon, MailIcon, MapPinIcon, WhatsAppIcon } from "./Icons";

export function Hero({ locale }: { locale: Locale }) {
  const t = DICTIONARIES[locale].hero;
  const cv = SITE.cv[locale];
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.from(".hero-eyebrow", { opacity: 0, y: 10, duration: 0.5 })
        .from(".hero-line", { opacity: 0, y: 28, duration: 0.7, stagger: 0.08 }, "-=0.2")
        .from(".hero-sub", { opacity: 0, y: 14, duration: 0.6 }, "-=0.35")
        .from(".hero-cta", { opacity: 0, y: 10, duration: 0.5 }, "-=0.3")
        .from(".hero-social", { opacity: 0, duration: 0.5 }, "-=0.2");
    }, rootRef);
    return () => ctx.revert();
  }, []);

  const socials = [
    { href: SITE.github.url, label: "GitHub", Icon: GitHubIcon },
    ...(SITE.linkedin ? [{ href: SITE.linkedin, label: "LinkedIn", Icon: LinkedInIcon }] : []),
    { href: `mailto:${SITE.email}`, label: "Email", Icon: MailIcon },
    { href: whatsappUrl, label: "WhatsApp", Icon: WhatsAppIcon },
  ];

  return (
    <section ref={rootRef} id="top" className="relative overflow-hidden">
      {/* Grilla de fondo sutil + halo */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 [background-image:linear-gradient(var(--border)_1px,transparent_1px),linear-gradient(90deg,var(--border)_1px,transparent_1px)] [background-size:64px_64px] opacity-40 [mask-image:radial-gradient(ellipse_70%_60%_at_50%_0%,#000_30%,transparent_75%)]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 left-1/2 h-[520px] w-[min(1200px,90vw)] -translate-x-1/2 rounded-full bg-blue/20 blur-[120px]"
      />

      <div className="relative page-container pt-20 pb-24 sm:pt-28 sm:pb-32">
        <div className="hero-eyebrow flex flex-wrap items-center gap-3">
          <span className="inline-flex items-center gap-2 rounded-full border border-green/30 bg-green/10 px-3 py-1 text-xs font-medium text-green">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-green" />
            </span>
            {t.available}
          </span>
          <span className="inline-flex items-center gap-1.5 text-xs text-muted">
            <MapPinIcon width={14} height={14} />
            {SITE.location}
          </span>
        </div>

        <h1 className="mt-8 font-[family-name:var(--font-display)] text-[12vw] leading-[0.98] font-medium tracking-tight text-text sm:text-[7vw] lg:text-[80px] 2xl:text-[104px]">
          <span className="hero-line block">{t.line1}</span>
          <span className="hero-line block bg-gradient-to-r from-blue to-[#a78bfa] bg-clip-text text-transparent">
            {t.line2}
          </span>
        </h1>

        <p className="hero-sub mt-8 max-w-xl 2xl:max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
          {t.sub}
        </p>

        <div className="hero-cta mt-10 flex flex-wrap items-center gap-3">
          <a
            href="#work"
            className="rounded-lg bg-blue px-5 py-3 text-sm font-medium text-[#06090d] shadow-[0_8px_30px_-8px_var(--blue)] transition-colors hover:bg-[#6fa2ff]"
          >
            {t.viewWork}
          </a>
          <a
            href="#contact"
            className="inline-flex items-center gap-1.5 rounded-lg border border-border-strong px-5 py-3 text-sm font-medium text-text transition-colors hover:bg-surface"
          >
            {t.contact} <ArrowUpRightIcon width={15} height={15} />
          </a>
          {cv ? (
            <a
              href={cv}
              download
              className="inline-flex items-center gap-1.5 rounded-lg px-4 py-3 text-sm font-medium text-muted transition-colors hover:text-text"
            >
              <ArrowDownIcon width={15} height={15} /> {t.downloadCv}
            </a>
          ) : null}
        </div>

        <ul className="hero-social mt-12 flex items-center gap-2">
          {socials.map(({ href, label, Icon }) => (
            <li key={label}>
              <a
                href={href}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel="noreferrer"
                aria-label={label}
                title={label}
                className="grid h-10 w-10 place-items-center rounded-lg border border-border text-muted transition-colors hover:border-border-strong hover:text-text"
              >
                <Icon />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
