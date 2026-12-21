import Image from "next/image";
import type { Project } from "@/lib/types";
import { urlForImage } from "@/sanity/image";
import { ArrowUpRightIcon, GitHubIcon } from "./Icons";

const STATUS_LABEL: Record<Project["status"], string> = {
  live: "Live",
  "case-study": "Case study",
  wip: "In progress",
};

const STATUS_DOT: Record<Project["status"], string> = {
  live: "bg-green",
  "case-study": "bg-blue",
  wip: "bg-amber",
};

function StatusPill({ status }: { status: Project["status"] }) {
  return (
    <span className="flex shrink-0 items-center gap-1.5 rounded-full border border-border px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-muted">
      <span className={`h-1.5 w-1.5 rounded-full ${STATUS_DOT[status]}`} aria-hidden />
      {STATUS_LABEL[status]}
    </span>
  );
}

function hostOf(url?: string) {
  if (!url) return "";
  if (!url.startsWith("http")) return `portfolio${url}`;
  return new URL(url).host + new URL(url).pathname.replace(/\/$/, "");
}

function isExternal(url: string) {
  return url.startsWith("http");
}

function Cover({ project }: { project: Project }) {
  const src = project.coverImage
    ? urlForImage(project.coverImage).width(1440).height(900).url()
    : project.coverSrc;

  return (
    <div className="relative overflow-hidden border-b border-border bg-bg">
      {/* Barra tipo navegador */}
      <div className="flex items-center gap-2 border-b border-border px-4 py-2.5">
        <span className="flex gap-1.5" aria-hidden>
          <span className="h-2.5 w-2.5 rounded-full bg-border-strong" />
          <span className="h-2.5 w-2.5 rounded-full bg-border-strong" />
          <span className="h-2.5 w-2.5 rounded-full bg-border-strong" />
        </span>
        <span className="ml-2 truncate rounded bg-surface px-2 py-0.5 font-mono text-[10px] text-muted-dim">
          {hostOf(project.liveUrl || project.githubUrl)}
        </span>
      </div>
      <div className="aspect-[16/9] overflow-hidden">
        {src ? (
          <Image
            src={src}
            alt={`Screenshot of ${project.title}`}
            width={1440}
            height={900}
            sizes="(min-width: 1024px) 560px, 100vw"
            className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
          />
        ) : project.apiPreview ? (
          <ApiPreview preview={project.apiPreview} />
        ) : (
          <div className="relative grid h-full w-full place-items-center bg-[radial-gradient(circle_at_30%_30%,rgba(76,141,255,0.35),transparent_55%),radial-gradient(circle_at_70%_70%,rgba(167,139,250,0.3),transparent_55%)]">
            <div className="h-40 w-40 rounded-full border border-blue/40 shadow-[0_0_80px_rgba(76,141,255,0.45)] [background:repeating-radial-gradient(circle,rgba(231,234,238,0.5)_0_1px,transparent_1px_9px)] transition-transform duration-700 group-hover:scale-110 group-hover:rotate-12" />
          </div>
        )}
      </div>
    </div>
  );
}

/** Portada para APIs: una request y su respuesta, como en una terminal. */
function ApiPreview({ preview }: { preview: NonNullable<Project["apiPreview"]> }) {
  const ok = preview.status.startsWith("2");
  return (
    <div
      className="relative flex h-full w-full flex-col gap-3 overflow-hidden bg-[radial-gradient(circle_at_85%_0%,rgba(76,141,255,0.16),transparent_55%)] p-5 font-mono text-[11px] leading-relaxed sm:p-6 sm:text-[12px]"
      aria-hidden
    >
      <pre className="whitespace-pre-wrap text-text">
        <span className="text-blue">$ </span>
        {preview.request}
      </pre>
      <div className="flex items-center gap-2">
        <span
          className={`rounded px-1.5 py-0.5 text-[10px] font-semibold ${
            ok ? "bg-green/15 text-green" : "bg-amber/15 text-amber"
          }`}
        >
          {preview.status}
        </span>
        <span className="h-px flex-1 bg-border" />
      </div>
      <pre className="whitespace-pre-wrap text-muted transition-transform duration-700 ease-out group-hover:-translate-y-1">
        {preview.response}
      </pre>
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-bg to-transparent" />
    </div>
  );
}

/** Tarjeta grande para proyectos destacados. */
export function ProjectCard({ project }: { project: Project }) {
  const live = project.liveUrl;
  const code = project.githubUrl;

  return (
    <article className="project-card group flex flex-col overflow-hidden rounded-2xl border border-border bg-surface transition-[border-color,transform] duration-300 hover:-translate-y-1 hover:border-border-strong">
      {live ? (
        <a
          href={live}
          {...(isExternal(live) ? { target: "_blank", rel: "noreferrer" } : {})}
          tabIndex={-1}
          aria-hidden
        >
          <Cover project={project} />
        </a>
      ) : (
        <Cover project={project} />
      )}

      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <div className="flex items-start justify-between gap-4">
          <h3 className="font-[family-name:var(--font-display)] text-2xl font-medium text-text">
            {project.title}
          </h3>
          <StatusPill status={project.status} />
        </div>

        <p className="mt-2 text-[15px] leading-relaxed text-text/90">{project.pitch}</p>
        {project.description ? (
          <p className="mt-3 text-sm leading-relaxed text-muted">{project.description}</p>
        ) : null}

        {project.stack?.length ? (
          <ul className="mt-5 flex flex-wrap gap-1.5">
            {project.stack.map((tech) => (
              <li key={tech} className="rounded-md bg-bg px-2.5 py-1 font-mono text-[11px] text-muted">
                {tech}
              </li>
            ))}
          </ul>
        ) : null}

        {live && project.apiPreview ? (
          <p className="mt-5 font-mono text-[11px] leading-relaxed text-muted-dim">
            Interactive Swagger docs with demo data. Free hosting: the first request may take ~1 min to wake the server.
          </p>
        ) : null}

        <div className="mt-auto flex flex-wrap gap-5 pt-6 text-sm font-medium">
          {live ? (
            <a
              href={live}
              {...(isExternal(live) ? { target: "_blank", rel: "noreferrer" } : {})}
              className="inline-flex items-center gap-1.5 text-blue hover:underline hover:underline-offset-4"
            >
              {project.apiPreview ? "Try the API" : isExternal(live) ? "Visit site" : "Open demo"}{" "}
              <ArrowUpRightIcon width={15} height={15} />
            </a>
          ) : null}
          {code ? (
            <a
              href={code}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-muted transition-colors hover:text-text"
            >
              <GitHubIcon width={15} height={15} /> Source
            </a>
          ) : null}
        </div>
      </div>
    </article>
  );
}

/** Fila compacta para el resto de los proyectos. */
export function ProjectRow({ project }: { project: Project }) {
  const href = project.liveUrl || project.githubUrl;
  const Wrapper = href ? "a" : "div";
  return (
    <Wrapper
      {...(href ? { href, ...(isExternal(href) ? { target: "_blank", rel: "noreferrer" } : {}) } : {})}
      className="project-card group flex flex-col gap-3 border-t border-border py-6 transition-colors sm:flex-row sm:items-center sm:gap-8"
    >
      <h3 className="w-48 shrink-0 font-[family-name:var(--font-display)] text-xl font-medium text-text">
        {project.title}
      </h3>
      <p className="flex-1 text-sm leading-relaxed text-muted">{project.pitch}</p>
      <div className="flex items-center gap-4">
        <ul className="hidden flex-wrap gap-1.5 md:flex">
          {project.stack.slice(0, 3).map((tech) => (
            <li key={tech} className="rounded-md bg-surface px-2 py-0.5 font-mono text-[11px] text-muted">
              {tech}
            </li>
          ))}
        </ul>
        {href ? (
          <ArrowUpRightIcon className="shrink-0 text-muted transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-blue" />
        ) : null}
      </div>
    </Wrapper>
  );
}
