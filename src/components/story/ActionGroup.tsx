import type { ReactNode } from 'react';
import styles from './ActionGroup.module.css';

export function ActionGroup({
  children,
  ariaLabel,
  align = 'start',
}: {
  children: ReactNode;
  ariaLabel?: string;
  align?: 'start' | 'center' | 'end';
}) {
  const className = [styles.group, styles[align]].join(' ');
  return ariaLabel ? (
    <nav className={className} aria-label={ariaLabel}>
      {children}
    </nav>
  ) : (
    <div className={className}>{children}</div>
  );
}
