export const apiVersion = process.env.NEXT_PUBLIC_SANITY_API_VERSION || "2025-01-01";

export const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "production";

export const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || "";

// Sanity valida el formato del projectId apenas se construye el cliente,
// incluso si después nunca se usa. Le pasamos un valor "de relleno" con
// formato válido para que el build no se rompa cuando todavía no hay un
// proyecto de Sanity conectado; `isSanityConfigured` es lo que realmente
// decide si se intenta pedir datos reales (ver src/lib/get-projects.ts).
export const clientProjectId = projectId || "placeholder";

// Si todavía no conectaste un proyecto de Sanity real, la app cae a datos de
// muestra (ver src/lib/fallback-projects.ts) en vez de romperse. Ver el
// README para los pasos de conexión.
export const isSanityConfigured = Boolean(projectId);
