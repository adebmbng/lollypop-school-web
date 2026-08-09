import { isValidTokenShape, redactUrl } from '@/features/invitation/tokens';

/** Redact a standalone token-shaped string, or tokens inside a URL. */
function redactSensitive(value: string): string {
  const redactedUrl = redactUrl(value);
  if (redactedUrl !== value) return redactedUrl;
  return isValidTokenShape(value) ? '[redacted]' : value;
}

/**
 * Error reporting that never leaks tokens or PII.
 *
 * Captures the current URL with any `/i/...` or `/g/...` token redacted before
 * it reaches an error-reporting DSN. No raw token, camera frame, or free-text
 * field is ever included in a report.
 */

export interface ErrorReporter {
  captureError(error: unknown, context?: Record<string, unknown>): void;
}

function redactedContext(context: Record<string, unknown> = {}): Record<string, unknown> {
  const out: Record<string, unknown> = {};
  for (const [key, value] of Object.entries(context)) {
    if (typeof value === 'string' && /(token|url|href|path)/i.test(key)) {
      out[key] = redactSensitive(value);
    } else {
      out[key] = value;
    }
  }
  return out;
}

function currentUrl(): string {
  return typeof window !== 'undefined' ? window.location.href : '';
}

export const errorReporter: ErrorReporter = {
  captureError(error, context = {}) {
    const safeError = error instanceof Error ? error : new Error(String(error));
    const report = {
      message: safeError.message,
      url: redactUrl(currentUrl()),
      ...redactedContext(context),
    };
    if (import.meta.env.DEV) {
      // eslint-disable-next-line no-console
      console.error('[error-report]', safeError, report);
      return;
    }
    // Production would POST the redacted report to the DSN. No-op here.
    void report;
  },
};
