import { beforeEach, describe, expect, it } from 'vitest';
import { hashToken } from './tokens';
import { clearDraft, loadDraft, saveDraft } from './rsvpDraft';
import type { RsvpDraft } from './rsvpDraft';

const TOKEN = 'Ab12_cdefGhij_klmn';

function baseDraft(): RsvpDraft {
  return {
    answer: 'yes',
    confirmedGuestIds: ['g-1'],
    details: { mealChoice: 'vegetarian', allergies: '', mobilityAssistance: false, note: ' ' },
    savedAt: new Date().toISOString(),
  };
}

describe('rsvpDraft', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it('round-trips a draft scoped to the token hash', async () => {
    await saveDraft(TOKEN, baseDraft());
    const loaded = await loadDraft(TOKEN);
    expect(loaded?.answer).toBe('yes');
    expect(loaded?.confirmedGuestIds).toEqual(['g-1']);
  });

  it('does not scope by the raw token but by its hash', async () => {
    await saveDraft(TOKEN, baseDraft());
    // The storage key must not contain the raw token.
    const keys = Object.keys(window.localStorage);
    expect(keys.some((k) => k.includes(TOKEN))).toBe(false);
    // A different token does not see the same draft.
    expect(await loadDraft('Another_Token_1234567')).toBeNull();
  });

  it('clears the draft on clear', async () => {
    await saveDraft(TOKEN, baseDraft());
    await clearDraft(TOKEN);
    expect(await loadDraft(TOKEN)).toBeNull();
  });

  it('discards expired drafts', async () => {
    const hash = await hashToken(TOKEN);
    const expired: RsvpDraft = {
      ...baseDraft(),
      savedAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 8).toISOString(),
    };
    window.localStorage.setItem(`rsvp-draft:${hash}`, JSON.stringify(expired));
    expect(await loadDraft(TOKEN)).toBeNull();
  });
});
