import { isLowPowerEnvironment } from '@/lib/motion/capabilities';

const MAX_JOURNEY_PIXEL_RATIO = 1.5;

/**
 * Checks the actual browser capability without constructing a Three.js
 * renderer. This keeps capability detection cheap and lets the caller keep
 * the static story art in place when WebGL is unavailable.
 */
export function canUseJourneyWebGL(): boolean {
  if (typeof window === 'undefined' || typeof document === 'undefined') return false;

  try {
    const canvas = document.createElement('canvas');
    return Boolean(canvas.getContext('webgl2'));
  } catch {
    return false;
  }
}

function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/**
 * Three.js is a progressive enhancement, not a requirement for the event
 * experience. Continuous GPU motion is disabled for users who have asked for
 * less motion or whose device/browser has signalled a constrained path.
 */
export function shouldUseJourneyScene(): boolean {
  return canUseJourneyWebGL() && !prefersReducedMotion() && !isLowPowerEnvironment();
}

export function getJourneyPixelRatio(): number {
  if (typeof window === 'undefined') return 1;
  const devicePixelRatio = Number.isFinite(window.devicePixelRatio) ? window.devicePixelRatio : 1;
  return Math.min(Math.max(devicePixelRatio, 1), MAX_JOURNEY_PIXEL_RATIO);
}
