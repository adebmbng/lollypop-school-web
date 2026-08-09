import { ErrorState } from '@/components/primitives/ErrorState';
import { Skeleton } from '@/components/primitives/Skeleton';
import { UpdateBanner } from '@/components/feedback/UpdateBanner';
import { Button } from '@/components/primitives/Button';
import { Link } from 'react-router-dom';
import { StructuredEvent } from '../components/StructuredEvent';
import { EventEssentials } from '../sections/EventEssentials';
import { Hero } from '../sections/Hero';
import { JourneyChapters } from '../sections/JourneyChapters';
import { SchedulePreview } from '../sections/SchedulePreview';
import { VenueSection } from '../sections/VenueSection';
import { useEvent } from '../useEvent';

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
    <>
      <StructuredEvent event={event} />
      {updates.length > 0 ? (
        <UpdateBanner title={updates[0].title}>{updates[0].body}</UpdateBanner>
      ) : null}
      <Hero event={event} />
      <JourneyChapters />
      <EventEssentials event={event} />
      <SchedulePreview event={event} />
      <VenueSection event={event} />
      <section id="rsvp" className="container" style={{ paddingBlock: 'var(--space-8)' }}>
        <h2>Have an invitation?</h2>
        <p className="text-muted">
          Open the invitation link from the school, or enter its invitation code to respond.
        </p>
        <Button asChild size="lg">
          <Link to="/rsvp">Open RSVP</Link>
        </Button>
      </section>
    </>
  );
}
