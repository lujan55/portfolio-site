import { DICTIONARIES, type Locale } from "@/lib/i18n";

export function About({ locale }: { locale: Locale }) {
  const t = DICTIONARIES[locale].about;
  const g = t.skillGroups;
  const s = t.skills;

  const skills: { group: string; items: string[] }[] = [
    { group: g.frontend, items: ["React", "Next.js", "TypeScript", "JavaScript", "Tailwind CSS", "HTML & CSS"] },
    { group: g.backend, items: ["Node.js", "Fastify", "Python", "FastAPI", s.rest, s.jwt] },
    { group: g.data, items: ["PostgreSQL", "SQL", "SQLAlchemy", "SQLite", "Sanity CMS"] },
    { group: g.motion, items: ["GSAP", "Three.js / R3F", "GLSL shaders", "SVG"] },
    { group: g.delivery, items: ["Vitest", "pytest", "Docker", "GitHub Actions", "Git"] },
    { group: g.craft, items: [s.a11y, s.responsive, s.figma, s.apiDesign] },
  ];

  const education = [
    { title: t.degree, detail: t.degreeSchool, status: t.completed },
    { title: t.course, detail: "Hudson County Community College", status: t.completedCourse },
  ];
  const languages = [
    { name: t.spanish, level: t.native },
    { name: t.english, level: t.englishLevel },
  ];

  return (
    <section id="about" className="border-t border-border">
      <div className="page-container grid gap-14 py-24 sm:py-32 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-amber">{t.eyebrow}</p>
          <h2 className="mt-4 font-[family-name:var(--font-display)] text-4xl font-medium leading-tight text-text sm:text-5xl">
            {t.title}
          </h2>
          <div className="mt-8 space-y-5 text-base leading-relaxed text-muted">
            <p>{t.p1}</p>
            <p>
              {t.p2a}
              <code className="rounded bg-surface px-1.5 py-0.5 font-mono text-sm text-text">eval()</code>
              {t.p2b}
            </p>
          </div>

          <div className="mt-12 grid gap-10 sm:grid-cols-[1.4fr_1fr]">
            <div>
              <h3 className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted">{t.education}</h3>
              <ul className="mt-4 space-y-4">
                {education.map((e) => (
                  <li key={e.title} className="border-l-2 border-blue/50 pl-4">
                    <p className="text-[15px] font-medium leading-snug text-text">{e.title}</p>
                    <p className="mt-1 text-sm text-muted">
                      {e.detail ? `${e.detail} · ` : ""}
                      <span className="text-green">{e.status}</span>
                    </p>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted">{t.languages}</h3>
              <ul className="mt-4 space-y-4">
                {languages.map((l) => (
                  <li key={l.name} className="border-l-2 border-border-strong pl-4">
                    <p className="text-[15px] font-medium leading-snug text-text">{l.name}</p>
                    <p className="mt-1 text-sm text-muted">{l.level}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="grid content-start gap-4 sm:grid-cols-2">
          {skills.map(({ group, items }) => (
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
