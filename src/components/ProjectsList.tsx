"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { Project } from "@/lib/types";
import { ProjectCard, ProjectRow } from "./ProjectCard";

gsap.registerPlugin(ScrollTrigger);

export function ProjectsList({ projects }: { projects: Project[] }) {
  const rootRef = useRef<HTMLDivElement>(null);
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
  }, [projects]);

  return (
    <div ref={rootRef}>
      <div className="grid gap-6 md:grid-cols-2">
        {featured.map((project) => (
          <ProjectCard key={project._id} project={project} />
        ))}
      </div>

      {others.length ? (
        <div className="mt-20">
          <h3 className="mb-2 font-mono text-xs uppercase tracking-[0.2em] text-muted">More projects</h3>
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
