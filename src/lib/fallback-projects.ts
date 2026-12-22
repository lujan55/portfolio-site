import type { Project } from "./types";

// Se usan mientras no haya un proyecto de Sanity conectado (ver README).
// Son contenido real — reemplazalos o editalos desde /studio una vez que
// conectes tu propio dataset.
export const FALLBACK_PROJECTS: Project[] = [
  {
    _id: "fallback-noa-containers",
    title: "NOA Containers",
    slug: { current: "noa-containers" },
    translations: {
      es: {
        pitch: "Sitio en producción para una empresa de venta y alquiler de contenedores marítimos en Tucumán.",
        description:
          "Proyecto para un cliente, online en noacontainers.com.ar. Sitio con Next.js App Router, catálogo de productos con galería, secciones de servicios y cobertura, contacto por WhatsApp, SEO (sitemap, robots, Open Graph) y animaciones con GSAP al hacer scroll.",
      },
    },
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
    _id: "fallback-umbral",
    title: "Umbral",
    slug: { current: "umbral" },
    translations: {
      es: {
        pitch: "Sitio de marca para un festival ficticio de luz y sonido, armado desde un CMS y con animación cuidada.",
        description:
          "Cada página se arma en Sanity a partir de 8 bloques, sin tocar código. El contenido queda en caché con \"use cache\" y etiquetas, y un webhook firmado de Sanity lo revalida al publicar; también hay vista previa de borradores. La animación usa GSAP (SplitText, un hero fijo con ScrollTrigger que se cruza como un umbral) y Motion (luz que sigue al cursor, marquesina que reacciona a la velocidad del scroll), y la tapa de cada artista viaja hasta su página con View Transitions. Cada página existe también en Markdown para agentes, con /llms.txt. La marca y los artistas son inventados.",
      },
    },
    pitch: "Brand site for a fictional light and sound festival, built from a CMS with studio-grade motion.",
    description:
      "Editors put every page together in Sanity from 8 block types, with no new code. Content is cached with \"use cache\" and tags, a signed Sanity webhook revalidates it on publish, and drafts can be previewed. Motion uses GSAP (SplitText, a pinned ScrollTrigger hero you walk through like a threshold) and Motion (a cursor-following light, a marquee that reacts to scroll speed), and each artist's cover morphs into their page with View Transitions. Every page is also served as Markdown for agents, with /llms.txt. The brand and artists are invented.",
    coverImage: null,
    stack: ["Next.js 16", "React 19", "TypeScript", "Sanity", "GSAP", "Motion", "Tailwind"],
    status: "live",
    liveUrl: "https://umbral-lujan-moyano.vercel.app",
    coverSrc: "/projects/umbral.jpg",
    githubUrl: "https://github.com/lujan55/umbral",
    featured: true,
  },
  {
    _id: "fallback-stock-panel",
    title: "Stock Panel",
    slug: { current: "stock-panel" },
    translations: {
      es: {
        pitch: "Panel full-stack de stock y pedidos construido sobre mi propia Stock API.",
        description:
          "Resumen de ventas con un gráfico SVG hecho a mano, catálogo con el historial de stock de cada producto y carga de pedidos con total en vivo y errores por línea si el stock se agota en plena venta. Roles admin y vendedor, JWT guardado en una cookie httpOnly, Server Actions para cada cambio y Cache Components que transmiten los datos dentro de una página prerenderizada. Ingreso a la demo con un clic.",
      },
    },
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
    translations: {
      es: {
        pitch: "API REST de inventario y pedidos con stock transaccional, segura ante ventas simultáneas.",
        description:
          "Los pedidos bloquean las filas de producto (SELECT … FOR UPDATE), así que dos ventas al mismo tiempo nunca venden de más: un test lanza 10 pedidos simultáneos sobre 3 unidades y exactamente 3 se concretan. Pedidos todo-o-nada, registro de cada movimiento de stock, máquina de estados que devuelve el stock al cancelar, roles admin/vendedor, reportes de ventas y documentación OpenAPI automática. SQL escrito a mano, sin ORM. Stock Panel es su frontend web.",
      },
    },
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
    translations: {
      es: {
        pitch: "API REST multiusuario para seguir hábitos, con rachas, estadísticas y autenticación JWT.",
        description:
          "La lógica de habitos-cli convertida en un servicio web: cuentas con contraseñas bcrypt y JWT, zona horaria por usuario para que “hoy” sea el hoy de cada persona, check-ins idempotentes, porcentaje de cumplimiento a 30 días y calendarios de 12 semanas. La unicidad la garantiza la base de datos y cada usuario está aislado (404, no 403). PostgreSQL en producción y SQLite en los tests.",
      },
    },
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
    translations: {
      es: {
        pitch: "Un toroide de puntos, deformado y girando, que reacciona al cursor.",
        description:
          "React Three Fiber + un shader GLSL escrito a mano (sin animaciones pregrabadas) con post-procesado bloom. Se ve en /lab.",
      },
    },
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
    translations: {
      es: {
        pitch: "El sitio que estás mirando ahora.",
        description:
          "Next.js App Router, TypeScript, Tailwind, animaciones con GSAP, versión en español e inglés y un Sanity Studio integrado en /studio para editar esta misma lista de proyectos.",
      },
    },
    pitch: "The site you're looking at right now.",
    description:
      "Next.js App Router, TypeScript, Tailwind, GSAP scroll animations, Spanish and English versions, and a Sanity Studio embedded at /studio for editing this exact project list.",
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
    translations: {
      es: {
        pitch: "Un panel del clima cuyo cielo animado coincide con el clima real y la hora local.",
        description:
          "Datos en vivo de Open-Meteo: pronóstico de 24 horas con curva de temperatura en SVG dibujada a mano y barras de lluvia, rango de 7 días, brújula de viento, escala UV y arco solar. Autocompletado de ciudades con cancelación de requests, °C/°F sin volver a consultar y una escena en CSS (sol/luna, nubes, lluvia, nieve, niebla, rayos) según la zona horaria de la ciudad.",
      },
    },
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
    translations: {
      es: {
        pitch: "Calculadora científica con su propio parser de expresiones, vista previa en vivo y temas.",
        description:
          "Sin eval(): un tokenizador y el algoritmo shunting-yard resuelven precedencia, paréntesis, menos unario y funciones (trigonometría en grados/radianes, logaritmos, raíces, factorial). Resultado en vivo, display con resaltado de sintaxis, memoria, historial persistente, tres temas de color y soporte completo de teclado.",
      },
    },
    pitch: "A scientific calculator with its own expression parser, live preview and themes.",
    description:
      "No eval(): a tokenizer plus the shunting-yard algorithm handle precedence, parentheses, unary minus and functions (trig in deg/rad, logs, roots, factorial). Live result preview, syntax-highlighted display, memory keys, persistent history, three color themes and full keyboard support.",
    coverImage: null,
    stack: ["JavaScript", "CSS", "Algorithms"],
    status: "live",
    liveUrl: "https://lujan55.github.io/calculadora/",
    coverSrc: "/projects/calculadora.png",
    githubUrl: "https://github.com/lujan55/calculadora",
    featured: false,
  },
  {
    _id: "fallback-habitos",
    title: "habitos-cli",
    slug: { current: "habitos-cli" },
    translations: {
      es: {
        pitch: "Un seguidor de hábitos que se instala como un comando de terminal real, con interfaz gráfica en Tkinter.",
        description:
          "Paquete de Python (instalable con pipx) con una CLI en Click, tablas de rachas con Rich, persistencia en SQLite, una app de escritorio que comparte la misma capa de datos y tests con pytest en Linux y Windows en CI. Después creció hasta convertirse en Hábitos API.",
      },
    },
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
