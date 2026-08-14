import { useId, type ReactNode } from 'react';
import styles from './StoryState.module.css';

export type StoryStateKind =
  'loading' | 'empty' | 'invalid' | 'expired' | 'revoked' | 'offline' | 'conflict' | 'error';

export interface StoryStateProps {
  kind: StoryStateKind;
  title: string;
  description: string;
  children?: ReactNode;
  headingLevel?: 'h1' | 'h2';
}

export function StoryState({
  kind,
  title,
  description,
  children,
  headingLevel = 'h2',
}: StoryStateProps) {
  const titleId = useId();
  const role =
    kind === 'loading' ? 'status' : kind === 'error' || kind === 'conflict' ? 'alert' : 'region';
  const Heading = headingLevel;
  return (
    <section
      className={[styles.state, styles[kind]].join(' ')}
      role={role}
      aria-labelledby={titleId}
      aria-busy={kind === 'loading' ? 'true' : undefined}
    >
      <span className={styles.orbit} aria-hidden="true" />
      <div className={styles.copy}>
        <p className="eyebrow">{kind}</p>
        <Heading id={titleId}>{title}</Heading>
        <p>{description}</p>
        {children ? <div className={styles.actions}>{children}</div> : null}
      </div>
    </section>
  );
}
