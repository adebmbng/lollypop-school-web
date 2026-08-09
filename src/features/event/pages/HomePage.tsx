import { ErrorState } from '@/components/primitives/ErrorState';
import { Skeleton } from '@/components/primitives/Skeleton';
import { Hero } from '../sections/Hero';
import { JourneyChapters } from '../sections/JourneyChapters';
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

  return (
    <>
      <Hero event={event} />
      <JourneyChapters />
      <section id="rsvp" className="container" style={{ paddingBlock: 'var(--space-8)' }}>
        <h2>Reserve your place</h2>
        <p className="text-muted">The RSVP journey opens in a later phase of the build.</p>
      </section>
    </>
  );
}
