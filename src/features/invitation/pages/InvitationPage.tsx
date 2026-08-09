import { useEffect, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Button } from '@/components/primitives/Button';
import { Skeleton } from '@/components/primitives/Skeleton';
import { useEvent } from '@/features/event/useEvent';
import { formatEventDate, formatEventTimeRange, formatTimezoneAbbr } from '@/lib/dates/format';
import { useInvitation } from '../useInvitation';
import { InvitationRecovery } from '../components/InvitationRecovery';
import styles from './InvitationPage.module.css';

function Envelope({ onOpen }: { onOpen: () => void }) {
  const [opening, setOpening] = useState(false);
  return (
    <div className={styles.envelopeWrap}>
      <button
        type="button"
        className={styles.envelope}
        onClick={() => {
          setOpening(true);
          onOpen();
        }}
        aria-label="Open your invitation"
      >
        <span className={styles.seal}>Lollypop Preschool Bandung</span>
      </button>
      {opening ? null : (
        <div className={styles.envelopeActions}>
          <Button onClick={onOpen}>Open invitation</Button>
          <Button variant="ghost" onClick={onOpen}>
            Skip animation
          </Button>
        </div>
      )}
    </div>
  );
}

export default function InvitationPage() {
  const { invitationToken = '' } = useParams();
  const invitationState = useInvitation(invitationToken);
  const { event } = useEvent();
  const [opened, setOpened] = useState(false);
  const cardTitleRef = useRef<HTMLHeadingElement>(null);

  // Focus handoff: when the envelope opens, move focus to the card heading so
  // keyboard/screen-reader users land on the opened content.
  useEffect(() => {
    if (opened) cardTitleRef.current?.focus();
  }, [opened]);

  if (invitationState.status === 'validating' || !event) {
    return (
      <div role="status" aria-label="Loading invitation">
        <Skeleton height="3rem" width="60%" />
        <Skeleton height="1rem" width="80%" style={{ marginBlockStart: 'var(--space-5)' }} />
      </div>
    );
  }

  if (invitationState.status !== 'loaded') {
    return <InvitationRecovery status={invitationState.status} />;
  }

  const invitation = invitationState.invitation;
  const deadlineText = new Intl.DateTimeFormat('en-US', {
    dateStyle: 'long',
    timeStyle: 'short',
    timeZone: event.timezone,
  }).format(new Date(invitation.rsvpDeadline));

  return (
    <div className={styles.page}>
      {!opened ? (
        <Envelope onOpen={() => setOpened(true)} />
      ) : (
        <article className={styles.card}>
          <p className="eyebrow">You&apos;re invited</p>
          <h1 ref={cardTitleRef} tabIndex={-1}>
            {invitation.greetingNames.join(' and ')}, join us for
            <br />
            <em>{event.themeTitle}</em>
          </h1>
          <p className={styles.deck}>{event.description}</p>

          <dl className={styles.essentials}>
            <div>
              <dt>Date</dt>
              <dd>{formatEventDate(event)}</dd>
            </div>
            <div>
              <dt>Time</dt>
              <dd>
                {formatEventTimeRange(event)} {formatTimezoneAbbr(event)}
              </dd>
            </div>
            <div>
              <dt>Where</dt>
              <dd>{event.venueName}</dd>
            </div>
          </dl>

          <div className={styles.rsvpBlock}>
            {invitation.status === 'pending' ? (
              <>
                <p className={styles.deadline}>Please reply by {deadlineText}.</p>
                <Button asChild size="lg">
                  <Link to={`/i/${invitationToken}/rsvp`}>RSVP now</Link>
                </Button>
              </>
            ) : (
              <>
                <p className={styles.deadline}>
                  You&apos;ve {invitation.status === 'accepted' ? 'accepted' : 'declined'} — thank
                  you!
                </p>
                <Button asChild size="lg" variant="secondary">
                  <Link to={`/i/${invitationToken}/rsvp`}>Update your response</Link>
                </Button>
              </>
            )}
            <p className={styles.privacy}>
              Your details are private and only shared with the organizers. You can update your
              response any time before the deadline.
            </p>
          </div>
        </article>
      )}
    </div>
  );
}
