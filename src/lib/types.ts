import type { Image } from "sanity";

export type ProjectStatus = "live" | "case-study" | "wip";

export type Project = {
  _id: string;
  title: string;
  slug: { current: string };
  pitch: string;
  description?: string;
  coverImage?: Image | null;
  /** Captura local en /public (se usa si no hay coverImage de Sanity). */
  coverSrc?: string;
  stack: string[];
  status: ProjectStatus;
  liveUrl?: string;
  githubUrl?: string;
  featured?: boolean;
  /** Para proyectos sin interfaz (APIs): una request de ejemplo y su respuesta, usada como portada. */
  apiPreview?: { request: string; status: string; response: string };
  /** Textos en otros idiomas; lo que falte se muestra en el idioma original. */
  translations?: Partial<Record<"es" | "en", { pitch?: string; description?: string }>>;
};
