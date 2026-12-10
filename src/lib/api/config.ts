/**
 * Global backend configuration.
 * Browser requests hit the Next.js `/api/*` rewrite proxy so CORS is avoided,
 * while server-side callers can target `SMARTHIRE_BACKEND_URL` directly.
 */
export const SMARTHIRE_BACKEND_URL = (
  process.env.SMARTHIRE_API_URL ?? "https://smarthire-s04x.onrender.com"
).replace(/\/+$/, "");

export const API_PROXY_BASE = "/api";
