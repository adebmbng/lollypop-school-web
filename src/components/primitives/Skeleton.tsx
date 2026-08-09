import type { HTMLAttributes } from 'react';
import styles from './Skeleton.module.css';

export interface SkeletonProps extends HTMLAttributes<HTMLDivElement> {
  /** Set the base width of the block; defaults to 100%. */
  width?: string;
  /** Set the height of the block; defaults to one line of text. */
  height?: string;
}

export function Skeleton({ width = '100%', height, className, style, ...rest }: SkeletonProps) {
  return (
    <div
      aria-hidden="true"
      className={[styles.skeleton, className].filter(Boolean).join(' ')}
      style={{ width, height, ...style }}
      {...rest}
    />
  );
}
