import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import { DICTIONARIES, HOME_PATH, type Locale } from "@/lib/i18n";
import { SITE } from "@/lib/site";
import "@/app/globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["500", "700"],
});

const inter = Inter({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

// En Vercel, VERCEL_PROJECT_PRODUCTION_URL es el dominio de producción (sin https://).
const siteUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : "http://localhost:3000";

/** Metadata de la home en cada idioma, enlazando la versión en el otro idioma. */
export function homeMetadata(locale: Locale): Metadata {
  const d = DICTIONARIES[locale];
  const title = `${SITE.name} — ${d.role}`;
  return {
    metadataBase: new URL(siteUrl),
    title,
    description: d.meta.description,
    alternates: {
      canonical: HOME_PATH[locale],
      languages: { es: HOME_PATH.es, en: HOME_PATH.en, "x-default": HOME_PATH.es },
    },
    openGraph: {
      title,
      description: d.meta.ogDescription,
      locale: locale === "es" ? "es_AR" : "en_US",
      images: ["/projects/noa-containers.png"],
    },
  };
}

/**
 * <html> y <body> compartidos. Hay dos layouts raíz, (es) y (en), para que cada
 * idioma salga con su propio lang en el HTML del servidor.
 */
export function RootShell({ locale, children }: { locale: Locale; children: React.ReactNode }) {
  return (
    <html lang={locale}>
      <body className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
