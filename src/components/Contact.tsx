"use client";

import { useState } from "react";
import { DICTIONARIES, type Locale } from "@/lib/i18n";
import { SITE, whatsappUrl } from "@/lib/site";
import {
  ArrowUpRightIcon,
  CheckIcon,
  CopyIcon,
  GitHubIcon,
  LinkedInIcon,
  MailIcon,
  PhoneIcon,
  WhatsAppIcon,
} from "./Icons";

export function Contact({ locale }: { locale: Locale }) {
  const t = DICTIONARIES[locale].contact;
  const [copied, setCopied] = useState(false);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(SITE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${SITE.email}`;
    }
  }

  const channels = [
    {
      label: "WhatsApp",
      value: SITE.phone.display,
      href: whatsappUrl,
      Icon: WhatsAppIcon,
      external: true,
    },
    {
      label: t.phone,
      value: SITE.phone.display,
      href: `tel:${SITE.phone.e164}`,
      Icon: PhoneIcon,
      external: false,
    },
    {
      label: "GitHub",
      value: `github.com/${SITE.github.user}`,
      href: SITE.github.url,
      Icon: GitHubIcon,
      external: true,
    },
    ...(SITE.linkedin
      ? [{ label: "LinkedIn", value: SITE.linkedin.split("linkedin.com/")[1], href: SITE.linkedin, Icon: LinkedInIcon, external: true }]
      : []),
  ];

  return (
    <section id="contact" className="border-t border-border">
      <div className="page-container py-24 sm:py-32">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-amber">{t.eyebrow}</p>
        <h2 className="mt-4 max-w-2xl font-[family-name:var(--font-display)] text-4xl font-medium leading-tight text-text sm:text-6xl">
          {t.title}
        </h2>
        <p className="mt-6 max-w-lg text-base leading-relaxed text-muted">
          {t.sub}
        </p>

        {/* Email destacado */}
        <div className="mt-12 flex flex-col gap-4 rounded-2xl border border-border bg-surface p-6 sm:p-8 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-4">
            <span className="hidden h-12 w-12 shrink-0 min-[420px]:grid place-items-center rounded-xl bg-blue/15 text-blue">
              <MailIcon width={22} height={22} />
            </span>
            <div className="min-w-0">
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted">Email</p>
              <a
                href={`mailto:${SITE.email}`}
                className="block break-all font-[family-name:var(--font-display)] text-base min-[360px]:text-lg font-medium text-text hover:text-blue sm:text-2xl md:text-xl lg:text-2xl"
              >
                {SITE.email}
              </a>
            </div>
          </div>
          <div className="flex shrink-0 gap-2">
            <button
              type="button"
              onClick={copyEmail}
              className="inline-flex items-center gap-2 whitespace-nowrap rounded-lg border border-border-strong px-4 py-2.5 text-sm font-medium text-text transition-colors hover:bg-bg"
            >
              {copied ? <CheckIcon width={16} height={16} className="text-green" /> : <CopyIcon width={16} height={16} />}
              {copied ? t.copied : t.copy}
            </button>
            <a
              href={`mailto:${SITE.email}`}
              className="inline-flex items-center gap-2 whitespace-nowrap rounded-lg bg-blue px-4 py-2.5 text-sm font-medium text-[#06090d] transition-colors hover:bg-[#6fa2ff]"
            >
              {t.send} <ArrowUpRightIcon width={15} height={15} />
            </a>
          </div>
        </div>

        <ul className={`mt-4 grid gap-4 ${channels.length > 3 ? "md:grid-cols-2 xl:grid-cols-4" : "sm:grid-cols-3"}`}>
          {channels.map(({ label, value, href, Icon, external }) => (
            <li key={label}>
              <a
                href={href}
                {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
                className="group flex h-full items-center gap-4 rounded-2xl border border-border bg-surface p-5 transition-colors hover:border-border-strong hover:bg-surface-hover"
              >
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-bg text-muted transition-colors group-hover:text-text">
                  <Icon />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-mono text-[11px] uppercase tracking-[0.16em] text-muted">{label}</span>
                  <span className="block truncate text-sm font-medium text-text">{value}</span>
                </span>
                <ArrowUpRightIcon width={16} height={16} className="shrink-0 text-muted-dim transition-colors group-hover:text-blue" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
