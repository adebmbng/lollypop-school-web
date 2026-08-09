import { ErrorState } from '@/components/primitives/ErrorState';
import { Skeleton } from '@/components/primitives/Skeleton';
import { rundownFixture } from '@/content/fixtures/rundown';
import { useEvent } from '@/features/event/useEvent';
import { formatEventDate, formatTimezoneAbbr } from '@/lib/dates/format';
import { LiveRundown } from '../components/LiveRundown';

export default function SchedulePage() {
  const { event, error } = useEvent();

  if (error) {
    return (
      <ErrorState title="Could not load the schedule" description="Please try again in a moment." />
    );
  }

  if (!event) {
    return (
      <div role="status" aria-label="Loading schedule">
        <Skeleton height="2.5rem" width="40%" />
        <Skeleton height="1rem" width="60%" style={{ marginBlockStart: 'var(--space-4)' }} />
      </div>
    );
  }

  return (
    <>
      <p className="eyebrow">Schedule</p>
      <h1>The rundown</h1>
      <p className="text-muted">
        {formatEventDate(event)} · {formatTimezoneAbbr(event)}
      </p>
      <div style={{ marginBlockStart: 'var(--space-6)' }}>
        <LiveRundown items={rundownFixture} timezone={event.timezone} />
      </div>
    </>
  );
}
