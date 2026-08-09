import { ErrorState } from '@/components/primitives/ErrorState';
import { Skeleton } from '@/components/primitives/Skeleton';
import { useEvent } from '../useEvent';
import { BandungArrival } from '../sections/BandungArrival';

export default function VenuePage() {
  const { event, error } = useEvent();

  if (error) {
    return (
      <ErrorState title="Could not load venue details" description="Please try again shortly." />
    );
  }

  if (!event) {
    return (
      <div role="status" aria-label="Loading venue">
        <Skeleton height="2.5rem" width="40%" />
        <Skeleton height="1rem" width="60%" style={{ marginBlockStart: 'var(--space-4)' }} />
      </div>
    );
  }

  return (
    <>
      <p className="eyebrow">Venue</p>
      <h1>Getting there</h1>
      <div style={{ marginBlockStart: 'var(--space-5)' }}>
        <BandungArrival event={event} />
      </div>
      <h3 style={{ marginBlockStart: 'var(--space-5)' }}>Contact</h3>
      <p>
        {event.contactDisplayName}
        <br />
        {event.contactChannel}
      </p>
    </>
  );
}
