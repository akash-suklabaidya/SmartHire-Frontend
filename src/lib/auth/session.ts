import type { AuthSession, UserRole } from "@/types";

const TOKEN_STORAGE_KEY = "smarthire_token";
const AUTH_CHANGE_EVENT = "smarthire-auth-change";

interface JwtPayload {
  sub?: string;
  role?: string;
  exp?: number;
}

let cachedToken: string | null = null;
let cachedSession: AuthSession | null = null;

function normalizeRole(rawRole: unknown): UserRole | null {
  if (typeof rawRole !== "string") {
    return null;
  }
  const upper = rawRole.toUpperCase();
  if (upper === "CANDIDATE" || upper === "RECRUITER" || upper === "ADMIN") {
    return upper;
  }
  return null;
}

export function decodeJwt(token: string): AuthSession | null {
  try {
    const parts = token.split(".");
    if (parts.length !== 3) {
      return null;
    }
    const base64 = parts[1].replace(/-/g, "+").replace(/_/g, "/");
    const padded = base64.padEnd(
      base64.length + ((4 - (base64.length % 4)) % 4),
      "=",
    );
    const json = atob(padded);
    const payload = JSON.parse(json) as JwtPayload;

    const role = normalizeRole(payload.role);
    if (!payload.sub || !role) {
      return null;
    }

    const expiresAt = typeof payload.exp === "number" ? payload.exp * 1000 : null;
    if (expiresAt !== null && Date.now() >= expiresAt) {
      return null;
    }

    return {
      token,
      email: payload.sub,
      role,
      expiresAt,
    };
  } catch {
    return null;
  }
}

export function saveSessionToken(token: string): AuthSession | null {
  const session = decodeJwt(token);
  if (!session) {
    return null;
  }
  cachedToken = token;
  cachedSession = session;
  if (typeof window !== "undefined") {
    window.localStorage.setItem(TOKEN_STORAGE_KEY, token);
    window.dispatchEvent(new Event(AUTH_CHANGE_EVENT));
  }
  return session;
}

export function getSession(): AuthSession | null {
  if (typeof window === "undefined") {
    return null;
  }
  const token = window.localStorage.getItem(TOKEN_STORAGE_KEY);
  if (!token) {
    cachedToken = null;
    cachedSession = null;
    return null;
  }
  if (
    token === cachedToken &&
    cachedSession &&
    (cachedSession.expiresAt === null || Date.now() < cachedSession.expiresAt)
  ) {
    return cachedSession;
  }
  const session = decodeJwt(token);
  if (!session) {
    cachedToken = null;
    cachedSession = null;
    window.localStorage.removeItem(TOKEN_STORAGE_KEY);
    return null;
  }
  cachedToken = token;
  cachedSession = session;
  return session;
}

export function getServerSession(): AuthSession | null {
  return null;
}

export function subscribeSession(listener: () => void): () => void {
  if (typeof window === "undefined") {
    return () => {};
  }
  window.addEventListener("storage", listener);
  window.addEventListener(AUTH_CHANGE_EVENT, listener);
  return () => {
    window.removeEventListener("storage", listener);
    window.removeEventListener(AUTH_CHANGE_EVENT, listener);
  };
}

export function clearSession(): void {
  cachedToken = null;
  cachedSession = null;
  if (typeof window !== "undefined") {
    window.localStorage.removeItem(TOKEN_STORAGE_KEY);
    window.dispatchEvent(new Event(AUTH_CHANGE_EVENT));
  }
}

export function getRoleHomePath(role: UserRole): string {
  switch (role) {
    case "CANDIDATE":
      return "/candidate";
    case "RECRUITER":
      return "/recruiter";
    case "ADMIN":
      return "/admin";
  }
}
