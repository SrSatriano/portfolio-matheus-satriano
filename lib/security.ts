/**
 * Utilitários defensivos de segurança Web (Protocolo P-02 — Zero Trust no Cliente).
 *
 * - Allowlist estrita de protocolos de URL (bloqueia javascript:, data:, vbscript:, file:).
 * - Serialização segura de JSON-LD prevenindo script-breakout XSS.
 */

const ALLOWED_PROTOCOLS = new Set(["https:", "http:", "mailto:"]);
const UNSAFE_CHAR_RE = /[\u0000-\u001F\u007F<>'"]/;

export function isSafeExternalUrl(raw: unknown): raw is string {
  if (typeof raw !== "string") return false;
  const trimmed = raw.trim();
  if (!trimmed || UNSAFE_CHAR_RE.test(trimmed)) return false;

  try {
    const parsed = new URL(trimmed);
    if (!ALLOWED_PROTOCOLS.has(parsed.protocol.toLowerCase())) {
      return false;
    }
    if ((parsed.protocol === "http:" || parsed.protocol === "https:") && !parsed.hostname) {
      return false;
    }
    if (parsed.protocol === "mailto:" && !parsed.pathname) {
      return false;
    }
    return true;
  } catch {
    return false;
  }
}

export function safeExternalUrl(raw: string | undefined, fallback = "#"): string {
  if (!raw) return fallback;
  return isSafeExternalUrl(raw) ? raw.trim() : fallback;
}

export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data)
    .replace(/</g, "\\u003c")
    .replace(/>/g, "\\u003e")
    .replace(/&/g, "\\u0026")
    .replace(/\u2028/g, "\\u2028")
    .replace(/\u2029/g, "\\u2029");
}
