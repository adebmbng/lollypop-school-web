import styles from './AmbientSparkles.module.css';

const SPARKLES = [
  { top: '12%', left: '8%', delay: '0s', size: 'medium' },
  { top: '22%', left: '82%', delay: '0.8s', size: 'small' },
  { top: '60%', left: '14%', delay: '1.6s', size: 'small' },
  { top: '70%', left: '78%', delay: '0.4s', size: 'large' },
  { top: '36%', left: '48%', delay: '2.2s', size: 'medium' },
  { top: '82%', left: '30%', delay: '1.2s', size: 'small' },
];

/**
 * Decorative ambient sparkles. Purely presentational (aria-hidden), styled to
 * be subtle and disabled entirely under prefers-reduced-motion. Respects the
 * `[data-paused]` attribute set by usePauseOnHidden.
 */
export function AmbientSparkles() {
  return (
    <div className={styles.wrap} aria-hidden="true">
      {SPARKLES.map((s, i) => (
        <span
          key={i}
          className={`${styles.sparkle} ${styles[s.size]}`}
          style={{ top: s.top, left: s.left, animationDelay: s.delay }}
        />
      ))}
    </div>
  );
}
