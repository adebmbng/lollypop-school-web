import { useId, type ReactNode } from 'react';
import styles from './TrustPanel.module.css';

export interface TrustPanelProps {
  title: string;
  children: ReactNode;
  href?: string;
  linkLabel?: string;
}

export function TrustPanel({ title, children, href, linkLabel }: TrustPanelProps) {
  const titleId = useId();
  return (
    <section className={styles.panel} aria-labelledby={titleId}>
      <div className={styles.seal} aria-hidden="true">
        <svg viewBox="0 0 32 32" focusable="false">
          <path d="m16 3 3.2 5.4 6.1 1.3-4.2 4.7.7 6.2-5.8-2.5-5.8 2.5.7-6.2-4.2-4.7 6.1-1.3L16 3Z" />
          <path d="m11.5 16 3 3 6-7" />
        </svg>
      </div>
      <div className={styles.copy}>
        <h2 id={titleId}>{title}</h2>
        <div>{children}</div>
        {href && linkLabel ? (
          <a className={styles.link} href={href}>
            {linkLabel}
          </a>
        ) : null}
      </div>
    </section>
  );
}
