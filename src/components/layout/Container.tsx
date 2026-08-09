import type { ElementType, HTMLAttributes } from 'react';
import styles from './Container.module.css';

export interface ContainerProps extends HTMLAttributes<HTMLElement> {
  as?: ElementType;
  /** Narrower reading measure for editorial content. */
  narrow?: boolean;
}

export function Container({ as: Tag = 'div', narrow = false, className, ...rest }: ContainerProps) {
  const classes = [styles.container, narrow ? styles.narrow : '', className]
    .filter(Boolean)
    .join(' ');
  return <Tag className={classes} {...rest} />;
}
