// Textos del sitio en los dos idiomas. Español es el idioma por defecto (ruta "/");
// inglés vive en "/en". Los textos de cada proyecto están en fallback-projects.ts.
import type { Project } from "./types";

export const LOCALES = ["es", "en"] as const;
export type Locale = (typeof LOCALES)[number];

export const HOME_PATH: Record<Locale, string> = { es: "/", en: "/en" };

const es = {
  role: "Desarrolladora Full-Stack",
  meta: {
    description:
      "Desarrolladora full-stack en Tucumán, Argentina. React, Next.js, Node.js, Python y PostgreSQL: productos web completos, de la interfaz a la API.",
    ogDescription: "Proyectos: sitios para clientes, APIs REST, un panel full-stack, apps web y experimentos con WebGL.",
  },
  nav: {
    work: "Proyectos",
    about: "Sobre mí",
    contact: "Contacto",
    hire: "Contratame",
    backToTop: "Volver arriba",
    switchTo: "EN",
    switchLabel: "View in English",
  },
  hero: {
    available: "Disponible para nuevos proyectos",
    line1: "Software que funciona,",
    line2: "de punta a punta.",
    sub: "Construyo productos web completos: interfaces rápidas y accesibles con React y Next.js, y las APIs que las sostienen con Node.js, Python y PostgreSQL. Desde sitios en producción para clientes reales hasta backends transaccionales.",
    viewWork: "Ver proyectos",
    contact: "Contactame",
    downloadCv: "Descargar CV",
  },
  work: {
    eyebrow: "Proyectos",
    title: "Lo que construí.",
    sub: "Un sitio en producción para un cliente, APIs con transacciones reales y tests, un panel full-stack que las usa, y apps hechas desde cero.",
    more: "Más proyectos",
  },
  project: {
    status: { live: "Online", "case-study": "Caso de estudio", wip: "En desarrollo" } as Record<Project["status"], string>,
    tryApi: "Probar la API",
    visit: "Ver sitio",
    demo: "Abrir demo",
    source: "Código",
    screenshotOf: "Captura de",
    apiNote:
      "Documentación interactiva (Swagger) con datos de demo. Hosting gratuito: la primera consulta puede tardar ~1 min mientras se despierta el servidor.",
  },
  about: {
    eyebrow: "Sobre mí",
    title: "Los detalles son el producto.",
    p1: "Soy desarrolladora full-stack y vivo en Tucumán, Argentina. Llevo proyectos desde un diseño en Figma o una idea suelta hasta producción: la interfaz, la API y la base de datos que hay detrás, como el sitio que hice y publiqué para NOA Containers.",
    p2a: "Me gustan las partes que muchos se saltean: el timing de una animación, el uso con teclado, los estados vacíos y de error, escribir el parser en vez de recurrir a ",
    p2b: ". En el backend eso significa transacciones que aguantan pedidos simultáneos, permisos validados en el servidor y tests que lo demuestran.",
    education: "Formación",
    languages: "Idiomas",
    completed: "Finalizada",
    completedCourse: "Finalizado",
    degree: "Tecnicatura Universitaria en Programación",
    degreeSchool: "Universidad Tecnológica Nacional · Facultad Regional Tucumán",
    course: "Curso de Marketing Digital",
    spanish: "Español",
    native: "Nativo",
    english: "Inglés",
    englishLevel: "B2 avanzado",
    skillGroups: {
      frontend: "Frontend",
      backend: "Backend",
      data: "Datos",
      motion: "Animación y gráficos",
      delivery: "Testing y entrega",
      craft: "Buenas prácticas",
    },
    skills: {
      rest: "APIs REST",
      jwt: "Autenticación JWT",
      a11y: "Accesibilidad",
      responsive: "Diseño responsive",
      figma: "De Figma a código",
      apiDesign: "Diseño de APIs",
    },
  },
  contact: {
    eyebrow: "Contacto",
    title: "¿Tenés un proyecto en mente? Hablemos.",
    sub: "Estoy abierta a trabajos freelance y puestos full-time. La forma más rápida de contactarme es por email o WhatsApp: suelo responder en el día.",
    phone: "Teléfono",
    linkedin: "Conectemos en LinkedIn",
    copy: "Copiar",
    copied: "¡Copiado!",
    send: "Enviar email",
  },
  footer: {
    backToTop: "Volver arriba ↑",
    builtWith: "Hecho con Next.js, TypeScript, Tailwind, GSAP y Sanity.",
  },
};

export type Dictionary = typeof es;

const en: Dictionary = {
  role: "Full-Stack Developer",
  meta: {
    description:
      "Full-stack developer in Tucumán, Argentina. React, Next.js, Node.js, Python and PostgreSQL — complete web products, from interface to API.",
    ogDescription: "Selected work: client sites, REST APIs, a full-stack dashboard, web apps and WebGL experiments.",
  },
  nav: {
    work: "Work",
    about: "About",
    contact: "Contact",
    hire: "Hire me",
    backToTop: "Back to top",
    switchTo: "ES",
    switchLabel: "Ver en español",
  },
  hero: {
    available: "Available for new projects",
    line1: "Software that",
    line2: "works, end to end.",
    sub: "I build complete web products: fast, accessible interfaces with React and Next.js, and the APIs behind them with Node.js, Python and PostgreSQL — from production sites for real clients to transactional backends.",
    viewWork: "View my work",
    contact: "Get in touch",
    downloadCv: "Download CV",
  },
  work: {
    eyebrow: "Selected work",
    title: "Things I've shipped.",
    sub: "A client site in production, backend APIs with real transactions and tests, a full-stack dashboard built on them, and apps written from scratch.",
    more: "More projects",
  },
  project: {
    status: { live: "Live", "case-study": "Case study", wip: "In progress" },
    tryApi: "Try the API",
    visit: "Visit site",
    demo: "Open demo",
    source: "Source",
    screenshotOf: "Screenshot of",
    apiNote: "Interactive Swagger docs with demo data. Free hosting: the first request may take ~1 min to wake the server.",
  },
  about: {
    eyebrow: "About",
    title: "Details are the product.",
    p1: "I'm a full-stack developer based in Tucumán, Argentina. I take projects from a Figma file or a rough idea all the way to production — the interface, the API and the database behind it — like the site I built and shipped for NOA Containers.",
    p2a: "I like the parts most people skip: the animation timing, the keyboard support, the empty and error states, writing the parser instead of reaching for ",
    p2b: ". On the backend that means transactions that hold up under concurrent requests, permissions enforced on the server, and tests that prove it.",
    education: "Education",
    languages: "Languages",
    completed: "Completed",
    completedCourse: "Completed",
    degree: "University Technical Degree in Programming",
    degreeSchool: "Universidad Tecnológica Nacional (UTN) · Tucumán Regional Faculty",
    course: "Digital Marketing Course",
    spanish: "Spanish",
    native: "Native",
    english: "English",
    englishLevel: "B2 (upper-intermediate)",
    skillGroups: {
      frontend: "Frontend",
      backend: "Backend",
      data: "Data",
      motion: "Motion & graphics",
      delivery: "Testing & delivery",
      craft: "Craft",
    },
    skills: {
      rest: "REST APIs",
      jwt: "JWT auth",
      a11y: "Accessibility",
      responsive: "Responsive design",
      figma: "Figma to code",
      apiDesign: "API design",
    },
  },
  contact: {
    eyebrow: "Contact",
    title: "Have a project in mind? Let's talk.",
    sub: "I'm open to freelance work and full-time roles. The fastest way to reach me is email or WhatsApp — I usually reply within a day.",
    phone: "Phone",
    linkedin: "Connect on LinkedIn",
    copy: "Copy",
    copied: "Copied!",
    send: "Send email",
  },
  footer: {
    backToTop: "Back to top ↑",
    builtWith: "Built with Next.js, TypeScript, Tailwind, GSAP and Sanity.",
  },
};

export const DICTIONARIES: Record<Locale, Dictionary> = { es, en };

/** Textos del proyecto en el idioma pedido (si falta la traducción, queda el original). */
export function localizeProject(project: Project, locale: Locale): Project {
  const tr = project.translations?.[locale];
  return tr ? { ...project, ...tr } : project;
}
