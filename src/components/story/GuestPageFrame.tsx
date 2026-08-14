import type { ReactNode } from 'react';
import styles from './GuestPageFrame.module.css';

export type GuestTheme =
  | 'event'
  | 'invitation'
  | 'seating'
  | 'profile'
  | 'trust'
  | 'offline';

export interface GuestPageFrameProps {
  theme: GuestTheme;
  children: ReactNode;
  ariaLabelledBy?: string;
  art?: ReactNode;
  className?: string;
}

export function GuestPageFrame({
  theme,
  children,
  ariaLabelledBy,
  art,
  className,
}: GuestPageFrameProps) {
  return (
    <section
      className={[styles.frame, className].filter(Boolean).join(' ')}
      data-testid="guest-page-frame"
      data-route-theme={theme}
      aria-labelledby={ariaLabelledBy}
    >
      {art ? (
        <div className={styles.art} aria-hidden="true">
          {art}
        </div>
      ) : null}
      <div className={styles.content}>{children}</div>
    </section>
  );
}
