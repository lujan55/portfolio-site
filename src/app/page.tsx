import { About } from "@/components/About";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { Navbar } from "@/components/Navbar";
import { ProjectsList } from "@/components/ProjectsList";
import { StackMarquee } from "@/components/StackMarquee";
import { getProjects } from "@/lib/get-projects";

export default async function Home() {
  const projects = await getProjects();

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <StackMarquee />

        <section id="work" className="mx-auto max-w-6xl px-6 py-24 sm:py-32">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-amber">Selected work</p>
              <h2 className="mt-4 max-w-lg font-[family-name:var(--font-display)] text-4xl font-medium leading-tight text-text sm:text-5xl">
                Things I&apos;ve shipped.
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-muted">
              A client site in production, backend APIs with real transactions and tests,
              apps built from scratch, and experiments that push the browser further.
            </p>
          </div>
          <div className="mt-14">
            <ProjectsList projects={projects} />
          </div>
        </section>

        <About />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
