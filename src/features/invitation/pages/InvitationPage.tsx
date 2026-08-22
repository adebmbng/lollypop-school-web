import { useEffect, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Button } from '@/components/primitives/Button';
import {
  ActionGroup,
  GuestPageFrame,
  KeepsakeCard,
  StoryIntro,
  StoryState,
  TrustPanel,
} from '@/components/story';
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
      <StoryState
        kind="loading"
        title="Loading your invitation"
        description="Checking the private path to your family’s celebration."
      />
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
    <GuestPageFrame
      theme="invitation"
      ariaLabelledBy="invitation-title"
      routeCode="INVITE / 01"
      routeLabel="Invitation reveal"
      nextStep={
        opened ? (
          <Button asChild variant="secondary">
            <Link to={`/i/${invitationToken}/rsvp`}>
              {invitation.status === 'pending' ? 'Continue to RSVP' : 'Update your response'}
            </Link>
          </Button>
        ) : (
          <p>Open the invitation to unlock your private RSVP path.</p>
        )
      }
    >
      {!opened ? (
        <>
          <StoryIntro
            eyebrow="A private invitation"
            title={<span id="invitation-title">Something special is waiting</span>}
            lead="A small envelope, a bright morning, and a place reserved for your family’s story."
          />
          <KeepsakeCard tone="coral">
            <Envelope onOpen={() => setOpened(true)} />
          </KeepsakeCard>
          <TrustPanel title="Made for your family">
            <p>
              This invitation opens only with the private link or code shared by the school. No
              public directory is involved.
            </p>
          </TrustPanel>
        </>
      ) : (
        <article className={styles.card}>
          <p className="eyebrow">You&apos;re invited</p>
          <h1 id="invitation-title" ref={cardTitleRef} tabIndex={-1}>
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
                <ActionGroup ariaLabel="Invitation actions">
                  <Button asChild size="lg">
                    <Link to={`/i/${invitationToken}/rsvp`}>RSVP now</Link>
                  </Button>
                  <Button asChild variant="secondary">
                    <Link to="/schedule">View the schedule</Link>
                  </Button>
                </ActionGroup>
              </>
            ) : (
              <>
                <p className={styles.deadline}>
                  You&apos;ve {invitation.status === 'accepted' ? 'accepted' : 'declined'} — thank
                  you!
                </p>
                <ActionGroup ariaLabel="Invitation actions">
                  <Button asChild size="lg" variant="secondary">
                    <Link to={`/i/${invitationToken}/rsvp`}>Update your response</Link>
                  </Button>
                  <Button asChild variant="ghost">
                    <Link to="/schedule">View the schedule</Link>
                  </Button>
                </ActionGroup>
              </>
            )}
            <TrustPanel title="Your details stay private">
              <p>
                Your response is shared only with the organizers. You can update it any time before
                the deadline.
              </p>
            </TrustPanel>
          </div>
        </article>
      )}
    </GuestPageFrame>
  );
}
