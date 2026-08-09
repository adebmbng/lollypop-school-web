import { tokenScopeLabel } from '@/features/invitation/tokens';

/**
 * Privacy-minimal analytics.
 *
 * Mode is `off` by default (see VITE_ANALYTICS_MODE). When enabled, it emits
 * coarse, aggregated events only. It never records a raw invitation/profile
 * token, PII, free-text fields, or camera-derived data. Token-scoped events
 * carry only a short hash prefix (see tokenScopeLabel).
 */

type AnalyticsMode = 'off' | 'privacy-minimal';

export interface AnalyticsService {
  track(event: string, payload?: Record<string, unknown>): void;
}

function resolveMode(): AnalyticsMode {
  const mode = import.meta.env.VITE_ANALYTICS_MODE as AnalyticsMode | undefined;
  return mode === 'privacy-minimal' ? 'privacy-minimal' : 'off';
}

/** Emit to a configured endpoint (stub; wire to your provider in production). */
function send(event: string, payload: Record<string, unknown>): void {
  if (import.meta.env.DEV) {
    // eslint-disable-next-line no-console
    console.debug('[analytics]', event, payload);
    return;
  }
  // Production would POST an aggregated, PII-free event to the ingest DSN.
  // Intentionally a no-op here; nothing personal ever leaves the device.
}

export const analyticsService: AnalyticsService = {
  track(event, payload = {}) {
    if (resolveMode() === 'off') return;
    send(event, payload);
  },
};

/** Convenience for token-scoped events that never pass the raw token. */
export function trackInvitationEvent(
  service: AnalyticsService,
  event: string,
  tokenHash: string,
  extra: Record<string, unknown> = {},
): void {
  service.track(event, { scope: tokenScopeLabel(tokenHash), ...extra });
}
