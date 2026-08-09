import { ErrorState } from '@/components/primitives/ErrorState';
import { Button } from '@/components/primitives/Button';
import { Skeleton } from '@/components/primitives/Skeleton';
import { mapsDirectionsUrl } from '@/lib/maps/directions';
import { useEvent } from '../useEvent';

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

  const notes = event.publicMetadata?.venueNotes;

  return (
    <>
      <p className="eyebrow">Venue</p>
      <h1>Getting there</h1>

      <h2>{event.venueName}</h2>
      <p className="text-muted">{event.venueAddress}</p>

      <div
        style={{
          marginBlockStart: 'var(--space-4)',
          display: 'flex',
          gap: 'var(--space-3)',
          flexWrap: 'wrap',
        }}
      >
        <Button asChild>
          <a href={event.mapUrl} target="_blank" rel="noreferrer noopener">
            Open in maps
          </a>
        </Button>
        <Button asChild variant="secondary">
          <a href={mapsDirectionsUrl(event.venueAddress)} target="_blank" rel="noreferrer noopener">
            Get directions
          </a>
        </Button>
      </div>

      {notes?.parking ? (
        <>
          <h3>Parking</h3>
          <p>{notes.parking}</p>
        </>
      ) : null}

      {notes?.transport ? (
        <>
          <h3>Transport</h3>
          <p>{notes.transport}</p>
        </>
      ) : null}

      <h3>Accessibility</h3>
      <p>{event.accessibilitySummary}</p>

      <h3>Contact</h3>
      <p>
        {event.contactDisplayName}
        <br />
        {event.contactChannel}
      </p>
    </>
  );
}
