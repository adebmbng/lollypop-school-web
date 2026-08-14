import type { ReactNode } from 'react';
import styles from './KeepsakeCard.module.css';

export type KeepsakeTone = 'cream' | 'coral' | 'mint' | 'violet' | 'ink';

export function KeepsakeCard({ tone, children }: { tone: KeepsakeTone; children: ReactNode }) {
  return (
    <article className={styles.card} data-keepsake-tone={tone}>
      {children}
    </article>
  );
}
