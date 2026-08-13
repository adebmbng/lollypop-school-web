import { useRef } from 'react';
import { useEnhancedMotion } from '@/lib/hooks/useEnhancedMotion';
import { usePauseOnHidden } from './pauseOnHidden';
import styles from './AmbientSparkles.module.css';

/**
 * Decorative ambient sparkles. Purely presentational (aria-hidden), styled to
 * be subtle and disabled entirely under prefers-reduced-motion. Respects the
 * `[data-paused]` attribute set by usePauseOnHidden.
 */
export function AmbientSparkles() {
  const ref = useRef<HTMLDivElement>(null);
  const enhancedMotion = useEnhancedMotion();
  usePauseOnHidden(ref);

  if (!enhancedMotion) return null;

  return (
    <div ref={ref} className={styles.wrap} aria-hidden="true">
      <picture>
        <source
          media="(min-width: 720px)"
          srcSet="/generated/ambient-sparkle-overlay.avif"
          type="image/avif"
        />
        <source
          media="(min-width: 720px)"
          srcSet="/generated/ambient-sparkle-overlay.webp"
          type="image/webp"
        />
        <source srcSet="/generated/ambient-sparkle-overlay-mobile.avif" type="image/avif" />
        <source srcSet="/generated/ambient-sparkle-overlay-mobile.webp" type="image/webp" />
        <img
          src="/generated/ambient-sparkle-overlay-mobile.png"
          alt=""
          width="1122"
          height="1402"
          loading="lazy"
          decoding="async"
        />
      </picture>
    </div>
  );
}
