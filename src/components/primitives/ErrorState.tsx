import type { ReactNode } from 'react';
import styles from './ErrorState.module.css';

export interface ErrorStateProps {
  title: string;
  description?: string;
  /** Optional recovery action(s); a retry Button is the common case. */
  children?: ReactNode;
  /** Support identifier shown without leaking request details. */
  correlationId?: string;
}

export function ErrorState({ title, description, children, correlationId }: ErrorStateProps) {
  return (
    <div className={styles.error} role="alert">
      <h3 className={styles.title}>{title}</h3>
      {description ? <p className={styles.description}>{description}</p> : null}
      {children ? <div className={styles.actions}>{children}</div> : null}
      {correlationId ? (
        <p className={styles.correlation}>
          Reference: <code>{correlationId}</code>
        </p>
      ) : null}
    </div>
  );
}
