import { Button } from '@/components/primitives/Button';
import { ErrorState } from '@/components/primitives/ErrorState';
import { Skeleton } from '@/components/primitives/Skeleton';
import { rundownFixture } from '@/content/fixtures/rundown';
import { useEvent } from '@/features/event/useEvent';
import { formatEventDate, formatTimezoneAbbr } from '@/lib/dates/format';
import { buildIcs, downloadIcs, googleCalendarUrl } from '@/lib/dates/ics';
import type { IcsEvent } from '@/lib/dates/ics';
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

  const icsEvent: IcsEvent = {
    uid: `${event.slug}@lollypop.example`,
    summary: `${event.name} — ${event.themeTitle}`,
    description: event.description,
    location: `${event.venueName}, ${event.venueAddress}`,
    startAt: event.startAt,
    endAt: event.endAt,
    url: typeof window !== 'undefined' ? window.location.origin : undefined,
  };

  return (
    <>
      <p className="eyebrow">Schedule</p>
      <h1>The rundown</h1>
      <p className="text-muted">
        {formatEventDate(event)} · {formatTimezoneAbbr(event)}
      </p>

      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: 'var(--space-3)',
          marginBlock: 'var(--space-5)',
        }}
      >
        <Button
          variant="secondary"
          onClick={() => downloadIcs(buildIcs(icsEvent), `${event.slug}.ics`)}
        >
          Download .ics
        </Button>
        <Button asChild variant="ghost">
          <a href={googleCalendarUrl(icsEvent)} target="_blank" rel="noreferrer noopener">
            Google Calendar
          </a>
        </Button>
      </div>

      <div style={{ marginBlockStart: 'var(--space-6)' }}>
        <LiveRundown items={rundownFixture} timezone={event.timezone} />
      </div>
    </>
  );
}
