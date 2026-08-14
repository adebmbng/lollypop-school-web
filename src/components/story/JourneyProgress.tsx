import type { ReactNode } from 'react';
import styles from './JourneyProgress.module.css';

export interface JourneyProgressStep {
  key: string;
  label: string;
  href?: string;
  status?: 'current' | 'complete' | 'upcoming';
  detail?: ReactNode;
}

export interface JourneyProgressProps {
  steps: readonly JourneyProgressStep[];
  ariaLabel: string;
  onStepSelect?: (key: string) => void;
}

export function JourneyProgress({ steps, ariaLabel, onStepSelect }: JourneyProgressProps) {
  return (
    <nav className={styles.nav} aria-label={ariaLabel}>
      <ol className={styles.list} aria-label={ariaLabel}>
        {steps.map((step, index) => {
          const status = step.status ?? 'upcoming';
          const marker = (
            <span className={styles.marker} aria-hidden="true">
              {index + 1}
            </span>
          );
          const content = (
            <>
              {marker}
              <span className={styles.copy}>
                <span className={styles.label}>{step.label}</span>
                {step.detail ? <span className={styles.detail}>{step.detail}</span> : null}
              </span>
            </>
          );

          return (
            <li
              key={step.key}
              className={[styles.item, styles[status]].join(' ')}
              aria-label={step.label}
              aria-current={status === 'current' ? 'step' : undefined}
            >
              {step.href ? (
                <a className={styles.link} href={step.href}>
                  {content}
                </a>
              ) : onStepSelect ? (
                <button
                  className={styles.button}
                  type="button"
                  onClick={() => onStepSelect(step.key)}
                  disabled={status === 'upcoming'}
                >
                  {content}
                </button>
              ) : (
                <span className={styles.static}>{content}</span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
