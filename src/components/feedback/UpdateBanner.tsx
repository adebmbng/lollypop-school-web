import { useState } from 'react';
import type { ReactNode } from 'react';
import styles from './UpdateBanner.module.css';

export interface UpdateBannerProps {
  /** Stable key; while set, the banner stays visible across re-renders. */
  title: string;
  children: ReactNode;
}

/** Prominent event-changes notice. Dismissible; persistence is optional. */
export function UpdateBanner({ title, children }: UpdateBannerProps) {
  const [dismissed, setDismissed] = useState(false);
  if (dismissed) return null;

  return (
    <section className={styles.banner} aria-label={title}>
      <div className={styles.body}>
        <p className={styles.title}>{title}</p>
        <div className={styles.content}>{children}</div>
      </div>
      <button
        type="button"
        className={styles.dismiss}
        onClick={() => setDismissed(true)}
        aria-label="Dismiss update notice"
      >
        ✕
      </button>
    </section>
  );
}
