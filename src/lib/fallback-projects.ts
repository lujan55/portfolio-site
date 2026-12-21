import type { Project } from "./types";

// Se usan mientras no haya un proyecto de Sanity conectado (ver README).
// Son contenido real — reemplazalos o editalos desde /studio una vez que
// conectes tu propio dataset.
export const FALLBACK_PROJECTS: Project[] = [
  {
    _id: "fallback-noa-containers",
    title: "NOA Containers",
    slug: { current: "noa-containers" },
    pitch: "Production website for a shipping-container sales and rental company in Tucumán.",
    description:
      "Client project, live at noacontainers.com.ar. Next.js App Router site with a product catalog and lightbox gallery, service and coverage sections, WhatsApp contact, SEO metadata (sitemap, robots, Open Graph) and GSAP scroll animations.",
    coverImage: null,
    stack: ["Next.js", "TypeScript", "Tailwind", "GSAP"],
    status: "live",
    liveUrl: "https://noacontainers.com.ar",
    coverSrc: "/projects/noa-containers.png",
    githubUrl: "",
    featured: true,
  },
  {
    _id: "fallback-stock-panel",
    title: "Stock Panel",
    slug: { current: "stock-panel" },
    pitch: "Full-stack inventory and orders dashboard on top of my own Stock API.",
    description:
      "Sales dashboard with a hand-built SVG chart, product catalog with a per-item stock ledger, and order entry with a live total and per-line errors when stock runs out mid-sale. Admin and staff roles, JWT kept in an httpOnly cookie, Server Actions for every mutation and Cache Components streaming data into a prerendered shell. One-click demo login.",
    coverImage: null,
    stack: ["Next.js 16", "React 19", "TypeScript", "Tailwind", "Server Actions", "Vitest"],
    status: "live",
    liveUrl: "https://stock-panel-lujan-moyano.vercel.app",
    coverSrc: "/projects/stock-panel.jpg",
    githubUrl: "https://github.com/lujan55/stock-panel",
    featured: true,
  },
  {
    _id: "fallback-stock-api",
    title: "Stock API",
    slug: { current: "stock-api" },
    pitch: "Inventory and order management REST API with transactional, concurrency-safe stock.",
    description:
      "Orders lock product rows (SELECT … FOR UPDATE) so simultaneous sales can never oversell: a test fires 10 concurrent orders at 3 units and exactly 3 succeed. All-or-nothing orders, a stock ledger for every change, an order state machine that restores stock on cancel, admin/staff roles, sales reports and auto-generated OpenAPI docs. Hand-written SQL, no ORM. Stock Panel is its web frontend.",
    coverImage: null,
    stack: ["Node.js", "TypeScript", "Fastify", "PostgreSQL", "JWT", "Vitest", "Docker"],
    status: "live",
    liveUrl: "https://stock-api-485f.onrender.com/docs",
    githubUrl: "https://github.com/lujan55/stock-api",
    featured: true,
    apiPreview: {
      request: `POST /orders
{ "customerName": "Bar La Esquina",
  "items": [{ "productId": 4, "quantity": 5 }] }`,
      status: "409 Conflict",
      response: `{ "error": "Conflict",
  "message": "Stock insuficiente",
  "details": { "items": [{
    "name": "Taza de cerámica",
    "requested": 5, "available": 3 }] } }`,
    },
  },
  {
    _id: "fallback-habitos-api",
    title: "Hábitos API",
    slug: { current: "habitos-api" },
    pitch: "Multi-user habit tracking REST API with streaks, stats and JWT authentication.",
    description:
      "The habitos-cli logic turned into a web service: accounts with bcrypt passwords and JWT, per-user timezones so “today” is the user's today, idempotent check-ins, 30-day completion rates and 12-week calendars. Uniqueness enforced by the database, users fully isolated (404, not 403). Runs on PostgreSQL in production and SQLite in tests.",
    coverImage: null,
    stack: ["Python", "FastAPI", "SQLAlchemy", "PostgreSQL", "pytest", "Docker"],
    status: "live",
    liveUrl: "https://habitos-api-8x48.onrender.com/docs",
    githubUrl: "https://github.com/lujan55/habitos-api",
    featured: true,
    apiPreview: {
      request: `PUT /habits/3/checkins/2026-12-21
Authorization: Bearer eyJhbGciOi…`,
      status: "201 Created",
      response: `GET /habits/3  →  200 OK
{ "name": "Leer 20 minutos",
  "current_streak": 12,
  "longest_streak": 30,
  "completion_rate_30d": 86.7,
  "last_7_days": [true, true, true, …] }`,
    },
  },
  {
    _id: "fallback-signal-field",
    title: "Signal Field",
    slug: { current: "signal-field" },
    pitch: "A distorted, rotating torus made of points that responds to the cursor.",
    description:
      "React Three Fiber + a hand-written GLSL shader (no pre-baked animation) with bloom post-processing. See it at /lab.",
    coverImage: null,
    stack: ["Three.js", "React Three Fiber", "GLSL"],
    status: "live",
    liveUrl: "/lab",
    githubUrl: "",
    featured: false,
  },
  {
    _id: "fallback-portfolio-site",
    title: "This portfolio",
    slug: { current: "portfolio-site" },
    pitch: "The site you're looking at right now.",
    description:
      "Next.js App Router, TypeScript, Tailwind, GSAP scroll animations and a Sanity Studio embedded at /studio for editing this exact project list.",
    coverImage: null,
    stack: ["Next.js", "TypeScript", "Tailwind", "GSAP", "Sanity"],
    status: "live",
    githubUrl: "",
    featured: false,
  },
  {
    _id: "fallback-horizonte",
    title: "Horizonte",
    slug: { current: "horizonte" },
    pitch: "A weather dashboard whose animated sky matches the real weather and local time.",
    description:
      "Live data from Open-Meteo: 24-hour forecast with a hand-drawn SVG temperature curve and rain bars, 7-day range chart, wind compass, UV scale and sun arc. City autocomplete with request cancellation, °C/°F without refetching, and a CSS scene (sun/moon, clouds, rain, snow, fog, lightning) driven by the city's own timezone.",
    coverImage: null,
    stack: ["JavaScript", "SVG", "CSS animation", "Open-Meteo API"],
    status: "live",
    liveUrl: "https://lujan55.github.io/clima/",
    coverSrc: "/projects/horizonte.png",
    githubUrl: "https://github.com/lujan55/clima",
    featured: true,
  },
  {
    _id: "fallback-calculadora",
    title: "Calculadora",
    slug: { current: "calculadora" },
    pitch: "A scientific calculator with its own expression parser, live preview and themes.",
    description:
      "No eval(): a tokenizer plus the shunting-yard algorithm handle precedence, parentheses, unary minus and functions (trig in deg/rad, logs, roots, factorial). Live result preview, syntax-highlighted display, memory keys, persistent history, three color themes and full keyboard support.",
    coverImage: null,
    stack: ["JavaScript", "CSS", "Algorithms"],
    status: "live",
    liveUrl: "https://lujan55.github.io/calculadora/",
    coverSrc: "/projects/calculadora.png",
    githubUrl: "https://github.com/lujan55/calculadora",
    featured: true,
  },
  {
    _id: "fallback-habitos",
    title: "habitos-cli",
    slug: { current: "habitos-cli" },
    pitch: "A habit tracker you install as a real terminal command, with a Tkinter GUI on top.",
    description:
      "Python package (installable via pipx) with a Click-based CLI, Rich-rendered streak tables, SQLite persistence, a desktop GUI sharing the same data layer, and a pytest suite running on Linux and Windows in CI. Later grown into Hábitos API.",
    coverImage: null,
    stack: ["Python", "SQLite", "Tkinter"],
    status: "case-study",
    githubUrl: "https://github.com/lujan55/habitos-cli",
    featured: false,
  },
];
