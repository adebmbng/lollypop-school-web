import { describe, expect, it, vi } from 'vitest';
import { trackInvitationEvent, analyticsService } from '@/lib/analytics/analytics';
import { errorReporter } from '@/lib/security/errorReporting';

const TOKEN_HASH = 'b3986fce8a407f0e6400acf2f0cf0ee1a1ba1a1ba1b3986fce';

describe('analytics redaction', () => {
  it('only ever records a short hash prefix, never a raw token', () => {
    const spy = vi.spyOn(analyticsService, 'track');
    trackInvitationEvent(analyticsService, 'rsvp_submitted', TOKEN_HASH);
    const payload = spy.mock.calls[0][1] as Record<string, unknown>;
    expect(payload.scope).toBe(TOKEN_HASH.slice(0, 12));
    expect(JSON.stringify(payload)).not.toContain(TOKEN_HASH);
    spy.mockRestore();
  });
});

describe('error report redaction', () => {
  it('redacts /i/ and /g/ tokens from the reported URL', () => {
    const consoleSpy = vi.spyOn(console, 'error').mockImplementation(() => {});
    // Simulate a tokenized URL.
    vi.stubGlobal('window', {
      location: { href: 'https://x.test/i/Ab12_cdefGhij_klmn/rsvp' },
    });
    errorReporter.captureError(new Error('boom'));
    const reported = consoleSpy.mock.calls[0][2] as { url: string };
    expect(reported.url).toContain('/i/[redacted]');
    expect(reported.url).not.toContain('Ab12_cdefGhij_klmn');
    consoleSpy.mockRestore();
    vi.unstubAllGlobals();
  });

  it('redacts token-like context fields', () => {
    const consoleSpy = vi.spyOn(console, 'error').mockImplementation(() => {});
    vi.stubGlobal('window', { location: { href: 'https://x.test/' } });
    errorReporter.captureError(new Error('boom'), {
      token: 'Ab12_cdefGhij_klmn',
      note: 'keep this',
    });
    const report = consoleSpy.mock.calls[0][2] as Record<string, unknown>;
    expect(String(report.token)).not.toContain('Ab12_cdefGhij_klmn');
    expect(report.note).toBe('keep this');
    consoleSpy.mockRestore();
    vi.unstubAllGlobals();
  });
});
