import { hashToken } from './tokens';
import type { RsvpDetails, RsvpAnswer } from './schema';

/**
 * Expiring local RSVP draft, scoped to a token hash (never the raw token).
 * Only non-sensitive fields are stored; the raw token and sensitive free text
 * are intentionally excluded. Cleared on successful submission or logout.
 */

export interface RsvpDraft {
  answer?: RsvpAnswer;
  confirmedGuestIds: string[];
  details: RsvpDetails;
  savedAt: string;
}

const DRAFT_TTL_MS = 1000 * 60 * 60 * 24 * 7; // 7 days

function storageAvailable(): boolean {
  try {
    const probe = '__draft_probe__';
    window.localStorage.setItem(probe, probe);
    window.localStorage.removeItem(probe);
    return true;
  } catch {
    return false;
  }
}

function keyFor(hash: string): string {
  return `rsvp-draft:${hash}`;
}

export async function loadDraft(token: string): Promise<RsvpDraft | null> {
  if (!storageAvailable()) return null;
  const hash = await hashToken(token);
  try {
    const raw = window.localStorage.getItem(keyFor(hash));
    if (!raw) return null;
    const draft = JSON.parse(raw) as RsvpDraft;
    if (!draft.savedAt) return null;
    if (Date.now() - new Date(draft.savedAt).getTime() > DRAFT_TTL_MS) {
      window.localStorage.removeItem(keyFor(hash));
      return null;
    }
    return draft;
  } catch {
    return null;
  }
}

export async function saveDraft(token: string, draft: RsvpDraft): Promise<void> {
  if (!storageAvailable()) return;
  const hash = await hashToken(token);
  try {
    window.localStorage.setItem(
      keyFor(hash),
      JSON.stringify({ ...draft, savedAt: new Date().toISOString() }),
    );
  } catch {
    // Storage full or unavailable — non-fatal; the user can still submit.
  }
}

export async function clearDraft(token: string): Promise<void> {
  if (!storageAvailable()) return;
  const hash = await hashToken(token);
  try {
    window.localStorage.removeItem(keyFor(hash));
  } catch {
    // ignore
  }
}
