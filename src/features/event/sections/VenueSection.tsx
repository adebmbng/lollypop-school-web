import { Link } from 'react-router-dom';
import { Button } from '@/components/primitives/Button';
import type { Event } from '../schema';
import styles from './VenueSection.module.css';

export function VenueSection({ event }: { event: Event }) {
  return (
    <section className={styles.section} aria-labelledby="venue-heading">
      <div className="container">
        <p className="eyebrow">Venue</p>
        <h2 id="venue-heading" className={styles.heading}>
          {event.venueName}
        </h2>
        <p className={styles.address}>{event.venueAddress}</p>
        <p className={styles.summary}>{event.accessibilitySummary}</p>
        <div className={styles.actions}>
          <Button asChild>
            <a href={event.mapUrl} target="_blank" rel="noreferrer noopener">
              Open in maps
            </a>
          </Button>
          <Button asChild variant="secondary">
            <Link to="/venue">Directions, parking &amp; access</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
