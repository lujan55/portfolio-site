import { SITE } from "@/lib/site";

const SKILLS: { group: string; items: string[] }[] = [
  { group: "Frontend", items: ["React", "Next.js", "TypeScript", "JavaScript", "Tailwind CSS", "HTML & CSS"] },
  { group: "Backend", items: ["Node.js", "Fastify", "Python", "FastAPI", "REST APIs", "JWT auth"] },
  { group: "Data", items: ["PostgreSQL", "SQL", "SQLAlchemy", "SQLite", "Sanity CMS"] },
  { group: "Motion & graphics", items: ["GSAP", "Three.js / R3F", "GLSL shaders", "SVG"] },
  { group: "Testing & delivery", items: ["Vitest", "pytest", "Docker", "GitHub Actions", "Git"] },
  { group: "Craft", items: ["Accessibility", "Responsive design", "Figma to code", "API design"] },
];

export function About() {
  return (
    <section id="about" className="border-t border-border">
      <div className="mx-auto grid max-w-6xl gap-14 px-6 py-24 sm:py-32 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-amber">About</p>
          <h2 className="mt-4 font-[family-name:var(--font-display)] text-4xl font-medium leading-tight text-text sm:text-5xl">
            Details are the product.
          </h2>
          <div className="mt-8 space-y-5 text-base leading-relaxed text-muted">
            <p>
              I&apos;m a {SITE.role.toLowerCase()} based in {SITE.location}. I take projects from a
              Figma file or a rough idea all the way to production — the interface, the API and the
              database behind it — like the site I built and shipped for NOA Containers.
            </p>
            <p>
              I like the parts most people skip: the animation timing, the keyboard support, the
              empty and error states, writing the parser instead of reaching for{" "}
              <code className="rounded bg-surface px-1.5 py-0.5 font-mono text-sm text-text">eval()</code>.
              On the backend that means transactions that hold up under concurrent requests,
              permissions enforced on the server, and tests that prove it.
            </p>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {SKILLS.map(({ group, items }) => (
            <div key={group} className="rounded-xl border border-border bg-surface p-6">
              <h3 className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted">{group}</h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {items.map((item) => (
                  <li
                    key={item}
                    className="rounded-md border border-border bg-bg px-2.5 py-1 text-[13px] text-text"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
