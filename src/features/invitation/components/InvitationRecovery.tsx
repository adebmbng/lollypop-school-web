import { Link } from 'react-router-dom';
import { Button } from '@/components/primitives/Button';
import { useEvent } from '@/features/event/useEvent';
import { Skeleton } from '@/components/primitives/Skeleton';
import styles from './InvitationRecovery.module.css';

type Recovery = 'invalid' | 'expired' | 'revoked';

function copyFor(status: Recovery): { title: string; body: string } {
  switch (status) {
    case 'expired':
      return {
        title: 'This invitation has expired',
        body: 'The RSVP deadline has passed. If you still need help, please reach the organizers below.',
      };
    case 'revoked':
      return {
        title: 'This invitation has been updated',
        body: 'A new invitation may have been sent. If you think this is a mistake, please contact the organizers.',
      };
    default:
      return {
        title: 'We could not find this invitation',
        body: 'The link may be mistyped or no longer active. Please check it or contact the organizers.',
      };
  }
}

export function InvitationRecovery({ status }: { status: Recovery }) {
  const { event, error } = useEvent();
  const copy = copyFor(status);

  if (!event && !error) {
    return (
      <div role="status" aria-label="Loading">
        <Skeleton height="2rem" width="50%" />
      </div>
    );
  }

  return (
    <section className={styles.card} aria-labelledby="recovery-title">
      <p className="eyebrow">Invitation</p>
      <h1 id="recovery-title">{copy.title}</h1>
      <p className={styles.body}>{copy.body}</p>
      <p className={styles.body}>
        {event ? (
          <>
            Questions? Contact {event.contactDisplayName} at <strong>{event.contactChannel}</strong>
            .
          </>
        ) : null}
      </p>
      <Button asChild variant="secondary">
        <Link to="/">Back to the event</Link>
      </Button>
    </section>
  );
}
