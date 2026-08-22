import type { ReactNode } from 'react';
import styles from './GuestPageFrame.module.css';

export type GuestTheme = 'event' | 'invitation' | 'seating' | 'profile' | 'trust' | 'offline';

export interface GuestPageFrameProps {
  theme: GuestTheme;
  children: ReactNode;
  ariaLabelledBy?: string;
  art?: ReactNode;
  className?: string;
  routeCode?: string;
  routeLabel?: string;
  nextStep?: ReactNode;
}

export function GuestPageFrame({
  theme,
  children,
  ariaLabelledBy,
  art,
  className,
  routeCode,
  routeLabel,
  nextStep,
}: GuestPageFrameProps) {
  return (
    <section
      className={[styles.frame, className].filter(Boolean).join(' ')}
      data-testid="guest-page-frame"
      data-route-theme={theme}
      data-motion-mode="static"
      aria-labelledby={ariaLabelledBy}
    >
      {art ? (
        <div className={styles.art} aria-hidden="true">
          {art}
        </div>
      ) : null}
      <div className={styles.content}>
        {routeCode || routeLabel ? (
          <div className={styles.routeMeta}>
            {routeCode ? <span className={styles.routeCode}>{routeCode}</span> : null}
            {routeCode && routeLabel ? (
              <span className={styles.routeRule} aria-hidden="true" />
            ) : null}
            {routeLabel ? <span className={styles.routeLabel}>{routeLabel}</span> : null}
          </div>
        ) : null}
        {children}
        {nextStep ? (
          <div className={styles.nextStep}>
            <p className={styles.nextStepEyebrow}>Next step</p>
            <div className={styles.nextStepContent}>{nextStep}</div>
          </div>
        ) : null}
      </div>
    </section>
  );
}
