"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { DICTIONARIES, localizeProject, type Locale } from "@/lib/i18n";
import type { Project } from "@/lib/types";
import { ProjectCard, ProjectRow } from "./ProjectCard";

gsap.registerPlugin(ScrollTrigger);

export function ProjectsList({ projects: raw, locale }: { projects: Project[]; locale: Locale }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const projects = raw.map((p) => localizeProject(p, locale));
  const featured = projects.filter((p) => p.featured);
  const others = projects.filter((p) => !p.featured);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".project-card").forEach((card) => {
        gsap.from(card, {
          opacity: 0,
          y: 40,
          duration: 0.7,
          ease: "power2.out",
          scrollTrigger: { trigger: card, start: "top 90%", once: true },
        });
      });
    }, rootRef);
    return () => ctx.revert();
  }, [raw]);

  return (
    <div ref={rootRef}>
      <div className="grid gap-6 md:grid-cols-2">
        {featured.map((project) => (
          <ProjectCard key={project._id} project={project} locale={locale} />
        ))}
      </div>

      {others.length ? (
        <div className="mt-20">
          <h3 className="mb-2 font-mono text-xs uppercase tracking-[0.2em] text-muted">{DICTIONARIES[locale].work.more}</h3>
          <div className="border-b border-border">
            {others.map((project) => (
              <ProjectRow key={project._id} project={project} />
            ))}
          </div>
        </div>
      ) : null}
    </div>
  );
}
