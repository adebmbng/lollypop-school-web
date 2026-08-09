import { formatEventDate, formatEventTimeRange, formatTimezoneAbbr } from '@/lib/dates/format';
import type { Event } from '../schema';
import styles from './EventEssentials.module.css';

export function EventEssentials({ event }: { event: Event }) {
  return (
    <section className={styles.section} aria-labelledby="essentials-heading">
      <div className="container">
        <p className="eyebrow">Event details</p>
        <h2 id="essentials-heading" className={styles.heading}>
          Everything you need to know
        </h2>

        <dl className={styles.grid}>
          <div className={styles.card}>
            <dt>Date</dt>
            <dd>{formatEventDate(event)}</dd>
          </div>
          <div className={styles.card}>
            <dt>Time</dt>
            <dd>
              {formatEventTimeRange(event)}{' '}
              <span className={styles.tz}>{formatTimezoneAbbr(event)}</span>
            </dd>
          </div>
          <div className={styles.card}>
            <dt>Venue</dt>
            <dd>
              {event.venueName}
              <br />
              <span className={styles.muted}>{event.venueAddress}</span>
            </dd>
          </div>
          <div className={styles.card}>
            <dt>Contact</dt>
            <dd>
              {event.contactDisplayName}
              <br />
              <span className={styles.muted}>{event.contactChannel}</span>
            </dd>
          </div>
        </dl>

        <div className={styles.guidance}>
          <div>
            <h3>Dress</h3>
            <p>{event.dressGuidance}</p>
          </div>
          <div>
            <h3>Arrival</h3>
            <p>{event.arrivalGuidance}</p>
          </div>
          <div>
            <h3>Accessibility</h3>
            <p>{event.accessibilitySummary}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
