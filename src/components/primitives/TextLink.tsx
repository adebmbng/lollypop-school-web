import type { AnchorHTMLAttributes } from 'react';
import styles from './TextLink.module.css';

export interface TextLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  /** Opens in a new tab and adds rel="noreferrer noopener". */
  external?: boolean;
  variant?: 'default' | 'accent';
}

export function TextLink({
  external = false,
  variant = 'default',
  className,
  children,
  ...rest
}: TextLinkProps) {
  const classes = [styles.link, styles[variant], className].filter(Boolean).join(' ');

  if (external) {
    return (
      <a className={classes} rel="noreferrer noopener" target="_blank" {...rest}>
        {children}
      </a>
    );
  }

  return (
    <a className={classes} {...rest}>
      {children}
    </a>
  );
}
