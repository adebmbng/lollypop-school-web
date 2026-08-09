import { ErrorState } from '@/components/primitives/ErrorState';
import { Skeleton } from '@/components/primitives/Skeleton';
import { UpdateBanner } from '@/components/feedback/UpdateBanner';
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
        <h2>Reserve your place</h2>
        <p className="text-muted">The RSVP journey opens in a later phase of the build.</p>
      </section>
    </>
  );
}
