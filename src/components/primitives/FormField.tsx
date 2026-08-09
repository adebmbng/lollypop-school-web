import { Children, cloneElement, isValidElement, useId } from 'react';
import type { ReactNode } from 'react';
import { FieldError } from './FieldError';
import styles from './FormField.module.css';

export interface FormFieldProps {
  label: string;
  htmlFor?: string;
  /** Text shown when the field is optional, e.g. "(optional)". */
  optionalText?: string;
  hint?: string;
  error?: string;
  children: ReactNode;
}

/**
 * Wraps a single form control with a labelled field: label, optional hint,
 * the control, and a linked inline error. The child element receives an id,
 * `aria-describedby`, and `aria-invalid` automatically.
 */
export function FormField({ label, htmlFor, optionalText, hint, error, children }: FormFieldProps) {
  const autoId = useId();
  const fieldId = htmlFor ?? autoId;
  const hintId = hint ? `${fieldId}-hint` : undefined;
  const errorId = error ? `${fieldId}-error` : undefined;

  const control = Children.only(children);
  const wired = isValidElement<{
    id?: string;
    'aria-describedby'?: string;
    'aria-invalid'?: boolean;
  }>(control)
    ? cloneElement(control, {
        id: fieldId,
        'aria-describedby': [hintId, errorId].filter(Boolean).join(' ') || undefined,
        'aria-invalid': error ? true : undefined,
      })
    : control;

  return (
    <div className={styles.field}>
      <label className={styles.label} htmlFor={fieldId}>
        {label}
        {optionalText ? <span className={styles.optional}>{optionalText}</span> : null}
      </label>
      {hint ? (
        <p id={hintId} className={styles.hint}>
          {hint}
        </p>
      ) : null}
      {wired}
      {error ? <FieldError id={errorId}>{error}</FieldError> : null}
    </div>
  );
}
