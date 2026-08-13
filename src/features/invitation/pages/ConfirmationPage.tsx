import { Link, useParams } from 'react-router-dom';
import { Button } from '@/components/primitives/Button';
import { useEnhancedMotion } from '@/lib/hooks/useEnhancedMotion';
import { Skeleton } from '@/components/primitives/Skeleton';
import { useEvent } from '@/features/event/useEvent';
import { buildIcs, downloadIcs, googleCalendarUrl } from '@/lib/dates/ics';
import type { IcsEvent } from '@/lib/dates/ics';
import { mapsDirectionsUrl } from '@/lib/maps/directions';
import { useInvitation } from '../useInvitation';
import { InvitationRecovery } from '../components/InvitationRecovery';
import styles from './ConfirmationPage.module.css';

export default function ConfirmationPage() {
  const { invitationToken = '' } = useParams();
  const enhancedMotion = useEnhancedMotion();
  const invitationState = useInvitation(invitationToken);
  const { event } = useEvent();

  if (invitationState.status === 'validating' || !event) {
    return (
      <div role="status" aria-label="Loading confirmation">
        <Skeleton height="2rem" width="50%" />
        <Skeleton height="1rem" width="70%" style={{ marginBlockStart: 'var(--space-4)' }} />
      </div>
    );
  }

  if (invitationState.status !== 'loaded') {
    return <InvitationRecovery status={invitationState.status} />;
  }

  const invitation = invitationState.invitation;
  const accepted = invitation.status === 'accepted';

  const icsEvent: IcsEvent = {
    uid: `${event.slug}@lollypop.example`,
    summary: `${event.name} — ${event.themeTitle}`,
    description: event.description,
    location: `${event.venueName}, ${event.venueAddress}`,
    startAt: event.startAt,
    endAt: event.endAt,
  };

  return (
    <div className={styles.page}>
      {accepted ? (
        <div className={styles.celebrationWrap} aria-hidden="true">
          {enhancedMotion ? (
            <picture className={styles.confetti}>
              <source
                media="(max-width: 719px)"
                srcSet="/generated/celebration-confetti-mobile.avif"
                type="image/avif"
              />
              <source
                media="(max-width: 719px)"
                srcSet="/generated/celebration-confetti-mobile.webp"
                type="image/webp"
              />
              <source srcSet="/generated/celebration-confetti.avif" type="image/avif" />
              <source srcSet="/generated/celebration-confetti.webp" type="image/webp" />
              <img
                src="/generated/celebration-confetti.png"
                alt=""
                width="1254"
                height="1254"
                loading="lazy"
                decoding="async"
              />
            </picture>
          ) : null}
          <svg className={styles.celebration} viewBox="0 0 120 60" focusable="false">
            <path
              d="M10 50 C 40 20, 70 14, 110 10"
              fill="none"
              stroke="var(--color-star-gold)"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            <path
              className={styles.star}
              d="M110 10 l2.5 6.5 6.5 2.5 -6.5 2.5 -2.5 6.5 -2.5 -6.5 -6.5 -2.5 6.5 -2.5 Z"
              fill="var(--color-star-gold)"
            />
          </svg>
        </div>
      ) : null}
      <p className="eyebrow">Thank you</p>
      <h1>{accepted ? 'See you there!' : 'Thanks for letting us know'}</h1>
      <p className={styles.deck}>
        {accepted
          ? `Your response for ${invitation.householdLabel} is saved. You can change it any time before the deadline.`
          : 'We appreciate your response. If anything changes, you can update it from your invitation link.'}
      </p>

      {accepted ? (
        <div className={styles.actions}>
          <Button asChild>
            <Link to={`/i/${invitationToken}/seats`}>Choose your seats</Link>
          </Button>
          <Button onClick={() => downloadIcs(buildIcs(icsEvent), `${event.slug}.ics`)}>
            Add to calendar
          </Button>
          <Button asChild variant="secondary">
            <a href={googleCalendarUrl(icsEvent)} target="_blank" rel="noreferrer noopener">
              Google Calendar
            </a>
          </Button>
          <Button asChild variant="secondary">
            <a
              href={mapsDirectionsUrl(event.venueAddress)}
              target="_blank"
              rel="noreferrer noopener"
            >
              Get directions
            </a>
          </Button>
        </div>
      ) : null}

      <div className={styles.links}>
        <Button asChild variant="ghost">
          <Link to={`/i/${invitationToken}/rsvp`}>Update your response</Link>
        </Button>
        <Button asChild variant="ghost">
          <Link to="/">Back to the event</Link>
        </Button>
      </div>
    </div>
  );
}
