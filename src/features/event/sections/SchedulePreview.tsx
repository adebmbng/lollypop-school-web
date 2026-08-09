import { Link } from 'react-router-dom';
import { Button } from '@/components/primitives/Button';
import { rundownFixture } from '@/content/fixtures/rundown';
import { formatInTimezone } from '@/lib/dates/format';
import type { Event } from '../schema';
import styles from './SchedulePreview.module.css';

const TIME_OPTIONS: Intl.DateTimeFormatOptions = { hour: 'numeric', minute: '2-digit' };

export function SchedulePreview({ event }: { event: Event }) {
  const preview = rundownFixture.slice(0, 3);

  return (
    <section className={styles.section} aria-labelledby="schedule-preview-heading">
      <div className="container">
        <p className="eyebrow">The rundown</p>
        <h2 id="schedule-preview-heading" className={styles.heading}>
          A day to remember
        </h2>

        <ol className={styles.list}>
          {preview.map((item) => (
            <li key={item.id}>
              <time className={styles.time}>
                {formatInTimezone(item.startsAt, event.timezone, TIME_OPTIONS)}
              </time>
              <div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            </li>
          ))}
        </ol>

        <Button asChild variant="secondary">
          <Link to="/schedule">See the full schedule</Link>
        </Button>
      </div>
    </section>
  );
}
