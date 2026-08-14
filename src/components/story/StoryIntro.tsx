import type { ReactNode } from 'react';
import styles from './StoryIntro.module.css';

export interface StoryIntroProps {
  eyebrow: string;
  title: ReactNode;
  lead?: ReactNode;
  children?: ReactNode;
}

export function StoryIntro({ eyebrow, title, lead, children }: StoryIntroProps) {
  return (
    <header className={styles.intro}>
      <p className="eyebrow">{eyebrow}</p>
      <h1>{title}</h1>
      {lead ? <p className={styles.lead}>{lead}</p> : null}
      {children ? <div className={styles.actions}>{children}</div> : null}
    </header>
  );
}
