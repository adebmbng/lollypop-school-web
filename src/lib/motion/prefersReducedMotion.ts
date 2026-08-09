const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)';

/**
 * Non-hook equivalent of `usePrefersReducedMotion` for code outside React.
 * Safe on the server and in non-DOM environments.
 */
export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return false;
  }
  return window.matchMedia(REDUCED_MOTION_QUERY).matches;
}
