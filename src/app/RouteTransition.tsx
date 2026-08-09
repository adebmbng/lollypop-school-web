import type { ReactNode } from 'react';
import { useLocation } from 'react-router-dom';
import styles from './RouteTransition.module.css';

/**
 * Restrained route transition: a short fade/rise keyed by pathname. Focus
 * management is preserved by RouteFocusManager (which targets #main, outside
 * this remount), and the animation is fully disabled under reduced motion and
 * without JS.
 */
export function RouteTransition({ children }: { children: ReactNode }) {
  const { pathname } = useLocation();
  return (
    <div key={pathname} className={styles.transition}>
      {children}
    </div>
  );
}
