import { ErrorState } from '@/components/primitives/ErrorState';
import { Skeleton } from '@/components/primitives/Skeleton';
import { useEvent } from '../useEvent';

export default function AccessibilityPage() {
  const { event, error } = useEvent();

  if (error) {
    return (
      <ErrorState
        title="Could not load accessibility details"
        description="Please try again shortly."
      />
    );
  }

  if (!event) {
    return (
      <div role="status" aria-label="Loading accessibility details">
        <Skeleton height="2.5rem" width="40%" />
        <Skeleton height="1rem" width="60%" style={{ marginBlockStart: 'var(--space-4)' }} />
      </div>
    );
  }

  return (
    <>
      <p className="eyebrow">Accessibility</p>
      <h1>Welcoming everyone</h1>
      <p className="text-muted">
        We&apos;re committed to making both the event and this website easy for everyone.
      </p>

      <h2>At the venue</h2>
      <p>{event.accessibilitySummary}</p>
      <p>
        Need a little extra help on the day? Let the organizers know when you RSVP, and we&apos;ll
        make sure there&apos;s a seat and a warm welcome waiting for you.
      </p>

      <h2>On this website</h2>
      <p>
        The site works with a keyboard, is announced clearly by screen readers, and respects
        reduced-motion preferences. Text reflows cleanly at 200% zoom and on narrow phones.
      </p>

      <h2>Questions or requests</h2>
      <p>
        Contact {event.contactDisplayName} at <strong>{event.contactChannel}</strong> and we&apos;ll
        do our best to help.
      </p>
    </>
  );
}
