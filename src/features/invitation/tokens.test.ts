import { describe, expect, it } from 'vitest';
import { hashToken, isValidTokenShape, redactUrl, tokenScopeLabel } from './tokens';

describe('token utilities', () => {
  it('hashes a token to a stable 64-char digest', async () => {
    const h = await hashToken('abc-def_123');
    expect(h).toHaveLength(64);
    expect(await hashToken('abc-def_123')).toBe(h);
  });

  it('scopes analytics labels to a short hash prefix', async () => {
    const h = await hashToken('some-opaque-token');
    expect(tokenScopeLabel(h)).toHaveLength(12);
    expect(tokenScopeLabel(h)).toBe(h.slice(0, 12));
  });

  it('validates opaque token shape', () => {
    expect(isValidTokenShape('Ab12_cdefGhij_klmn')).toBe(true);
    expect(isValidTokenShape('short')).toBe(false);
    expect(isValidTokenShape(undefined as unknown as string)).toBe(false);
    expect(isValidTokenShape('has spaces and/long chars!')).toBe(false);
  });

  it('redacts tokens from URLs for logs', () => {
    expect(redactUrl('https://x.test/i/Ab12_cdefGhij_klmn/rsvp')).toBe(
      'https://x.test/i/[redacted]/rsvp',
    );
    expect(redactUrl('https://x.test/g/Ab12_cdefGhij_klmn/selfie')).toBe(
      'https://x.test/g/[redacted]/selfie',
    );
  });
});
