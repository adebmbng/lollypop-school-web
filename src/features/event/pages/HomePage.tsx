import { ErrorState } from '@/components/primitives/ErrorState';
import { Skeleton } from '@/components/primitives/Skeleton';
import { UpdateBanner } from '@/components/feedback/UpdateBanner';
import { Button } from '@/components/primitives/Button';
import { Link } from 'react-router-dom';
import { StructuredEvent } from '../components/StructuredEvent';
import { EventEssentials } from '../sections/EventEssentials';
import { Hero } from '../sections/Hero';
import { JourneyAtlas } from '../sections/JourneyAtlas';
import { JourneyChapters } from '../sections/JourneyChapters';
import { JourneyIndex } from '../sections/JourneyIndex';
import { SchedulePreview } from '../sections/SchedulePreview';
import { VenueSection } from '../sections/VenueSection';
import { useEvent } from '../useEvent';
import styles from './HomePage.module.css';

export default function HomePage() {
  const { event, error } = useEvent();

  if (error) {
    return (
      <ErrorState
        title="Could not load event details"
        description="Please try again in a moment."
      />
    );
  }

  if (!event) {
    return (
      <div role="status" aria-label="Loading event">
        <Skeleton height="3rem" width="60%" />
        <Skeleton height="1.25rem" width="80%" style={{ marginBlockStart: 'var(--space-5)' }} />
      </div>
    );
  }

  const updates = event.publicMetadata?.updates ?? [];

  return (
    <div className={styles.home}>
      <StructuredEvent event={event} />
      {updates.length > 0 ? (
        <UpdateBanner title={updates[0].title}>{updates[0].body}</UpdateBanner>
      ) : null}
      <Hero event={event} />
      <JourneyIndex />
      <JourneyAtlas />
      <JourneyChapters />
      <EventEssentials event={event} />
      <SchedulePreview event={event} />
      <VenueSection event={event} />
      <section id="rsvp" className={styles.finalInvite} aria-labelledby="final-invite-heading">
        <div className="container">
          <div className={styles.finalOrnament} aria-hidden="true">
            <svg viewBox="0 0 320 160" fill="none">
              <path d="M3 127C70 7 164 15 222 77c26 28 52 33 95 12" />
              <circle cx="233" cy="78" r="8" />
              <path d="m287 27 3 8 8 3-8 3-3 8-3-8-8-3 8-3 3-8Z" />
            </svg>
          </div>
          <div className={styles.finalCopy}>
            <p className={styles.finalKicker}>One more little step</p>
            <h2 id="final-invite-heading">Your place on the journey</h2>
            <p>
              Open the invitation from the school or enter its code to save your place, share your
              details, and arrive with confidence.
            </p>
            <Button asChild size="lg" className={styles.finalButton}>
              <Link to="/rsvp">Open RSVP</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
