import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/primitives/Button';
import { formatInTimezone } from '@/lib/dates/format';
import type { RundownItem } from '../schema';
import { classifyRundownItem, sortedRundown } from '../rundownStatus';
import styles from './LiveRundown.module.css';

const ITEM_TIME_OPTIONS: Intl.DateTimeFormatOptions = {
  hour: 'numeric',
  minute: '2-digit',
};

export function LiveRundown({ items, timezone }: { items: RundownItem[]; timezone: string }) {
  const [now, setNow] = useState(() => new Date());

  // Refresh the now/next state every minute on event day.
  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 60_000);
    return () => window.clearInterval(id);
  }, []);

  const sorted = sortedRundown(items);

  return (
    <ol className={styles.timeline} aria-label="Event schedule">
      {sorted.map((item) => {
        const status = classifyRundownItem(item, now);
        const isCurrent = status === 'current';
        return (
          <li
            key={item.id}
            className={[styles.item, isCurrent ? styles.current : ''].filter(Boolean).join(' ')}
          >
            <time className={styles.time}>
              {formatInTimezone(item.startsAt, timezone, ITEM_TIME_OPTIONS)}
            </time>
            <div className={styles.body}>
              <div className={styles.titleRow}>
                <h3 className={styles.title}>{item.title}</h3>
                {isCurrent ? (
                  <span className={styles.nowBadge}>
                    <span className={styles.pulse} aria-hidden="true" /> Now
                  </span>
                ) : null}
              </div>
              <p className={styles.description}>{item.description}</p>
              <p className={styles.meta}>
                {item.locationLabel} · {item.audienceLabel}
              </p>
            </div>
          </li>
        );
      })}
      <li className={styles.actionRow}>
        <Button asChild variant="secondary">
          <Link to="/venue">Getting here</Link>
        </Button>
      </li>
    </ol>
  );
}
