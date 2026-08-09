import { useId } from 'react';
import styles from './FieldError.module.css';

export interface FieldErrorProps {
  id?: string;
  children: string;
}

/** Accessible inline error, linked from its field via aria-describedby. */
export function FieldError({ id, children }: FieldErrorProps) {
  const autoId = useId();
  const errorId = id ?? autoId;
  return (
    <p id={errorId} className={styles.error} role="alert">
      {children}
    </p>
  );
}
