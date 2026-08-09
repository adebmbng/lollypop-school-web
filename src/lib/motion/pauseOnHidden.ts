import { useEffect } from 'react';

/**
 * Pauses CSS/JS animations when the tab is hidden, resuming when visible.
 * Applies a `[data-paused]` attribute to the given element so CSS can gate
 * long-running animations.
 *
 * Respects prefers-reduced-motion: when reduced motion is on, animations are
 * already minimal, so this no-ops.
 */

/**
 * Set `data-paused` on `ref.current` while the document is hidden.
 * Pass `enabled=false` to skip (e.g. under reduced motion).
 */
export function usePauseOnHidden<T extends HTMLElement>(
  ref: { current: T | null },
  enabled = true,
): void {
  useEffect(() => {
    if (!enabled) return;
    const el = ref.current;
    if (!el) return;
    const update = () => {
      if (document.hidden) {
        el.dataset.paused = 'true';
      } else {
        delete el.dataset.paused;
      }
    };
    update();
    const handle = () => update();
    document.addEventListener('visibilitychange', handle);
    return () => document.removeEventListener('visibilitychange', handle);
  }, [ref, enabled]);
}
