/**
 * Token hygiene for invitation/profile tokens.
 *
 * Raw tokens are opaque and may be long/unstructured. We never persist a raw
 * token client-side (e.g. in localStorage drafts) because it is effectively a
 * credential. Instead we key local state by a SHA-256 hash of the token, which
 * is useless for re-auth but stable for scoping drafts and analytics.
 *
 * Uses the Web Crypto API (async) so it works in the browser and in tests.
 */

/** SHA-256 hex digest of a token — used to scope local state, never to auth. */
export async function hashToken(token: string): Promise<string> {
  const data = new TextEncoder().encode(token);
  const digest = await crypto.subtle.digest('SHA-256', data);
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

/** A coarse, safe scope label for analytics/draft keys. */
export function tokenScopeLabel(hash: string): string {
  // First 12 hex chars: enough to distinguish within a session, not enough to
  // reconstruct or brute-force the token.
  return hash.slice(0, 12);
}

/** Validate an opaque token's shape before it leaves the URL. */
export function isValidTokenShape(token: string): boolean {
  // Opaque tokens are URL-safe base64url-ish, 16–128 chars.
  return /^[A-Za-z0-9_-]{16,128}$/.test(token);
}

/** Strip a raw token from a URL string for error reporting / logs. */
export function redactUrl(rawUrl: string): string {
  return rawUrl.replace(/\/(i|g)\/[A-Za-z0-9_-]{16,128}/g, '/$1/[redacted]');
}
