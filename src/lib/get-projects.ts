import { client } from "@/sanity/client";
import { isSanityConfigured } from "@/sanity/env";
import { PROJECTS_QUERY } from "@/sanity/queries";
import { FALLBACK_PROJECTS } from "./fallback-projects";
import type { Project } from "./types";

export async function getProjects(): Promise<Project[]> {
  if (!isSanityConfigured) {
    return FALLBACK_PROJECTS;
  }

  try {
    const projects = await client.fetch<Project[]>(
      PROJECTS_QUERY,
      {},
      { next: { revalidate: 60 } },
    );
    return projects.length ? projects : FALLBACK_PROJECTS;
  } catch {
    return FALLBACK_PROJECTS;
  }
}
