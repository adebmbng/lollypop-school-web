import { usePrefersReducedMotion } from './usePrefersReducedMotion';
import { isLowPowerEnvironment } from '@/lib/motion/capabilities';

/**
 * Enhanced motion is progressive: reduced-motion users, data-saver users, and
 * very small devices keep the static composition and essential transitions.
 */
export function useEnhancedMotion(): boolean {
  const reduceMotion = usePrefersReducedMotion();
  return !reduceMotion && !isLowPowerEnvironment();
}
