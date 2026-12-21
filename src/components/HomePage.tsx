import { About } from "@/components/About";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { Navbar } from "@/components/Navbar";
import { ProjectsList } from "@/components/ProjectsList";
import { StackMarquee } from "@/components/StackMarquee";
import { getProjects } from "@/lib/get-projects";
import { DICTIONARIES, type Locale } from "@/lib/i18n";

/** La home completa; "/" la muestra en español y "/en" en inglés. */
export async function HomePage({ locale }: { locale: Locale }) {
  const projects = await getProjects();
  const t = DICTIONARIES[locale].work;

  return (
    <>
      <Navbar locale={locale} />
      <main>
        <Hero locale={locale} />
        <StackMarquee />

        <section id="work" className="page-container py-24 sm:py-32">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-amber">{t.eyebrow}</p>
              <h2 className="mt-4 max-w-lg font-[family-name:var(--font-display)] text-4xl font-medium leading-tight text-text sm:text-5xl">
                {t.title}
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-muted">{t.sub}</p>
          </div>
          <div className="mt-14">
            <ProjectsList projects={projects} locale={locale} />
          </div>
        </section>

        <About locale={locale} />
        <Contact locale={locale} />
      </main>
      <Footer locale={locale} />
    </>
  );
}
