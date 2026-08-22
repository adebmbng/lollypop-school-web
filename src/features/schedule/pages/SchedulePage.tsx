import { Button } from '@/components/primitives/Button';
import {
  ActionGroup,
  GuestPageFrame,
  KeepsakeCard,
  StoryIntro,
  StoryState,
} from '@/components/story';
import { rundownFixture } from '@/content/fixtures/rundown';
import { useEvent } from '@/features/event/useEvent';
import { formatEventDate, formatTimezoneAbbr } from '@/lib/dates/format';
import { buildIcs, downloadIcs, googleCalendarUrl } from '@/lib/dates/ics';
import type { IcsEvent } from '@/lib/dates/ics';
import { Link } from 'react-router-dom';
import { LiveRundown } from '../components/LiveRundown';
import styles from './SchedulePage.module.css';

export default function SchedulePage() {
  const { event, error } = useEvent();

  if (error) {
    return (
      <StoryState
        kind="error"
        title="Could not load the schedule"
        description="Please try again in a moment."
      />
    );
  }

  if (!event) {
    return (
      <StoryState
        kind="loading"
        title="Loading the day"
        description="Gathering the moments that will carry us through the celebration."
      />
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
    <GuestPageFrame
      theme="event"
      ariaLabelledBy="schedule-title"
      routeCode="EVENT / 01"
      routeLabel="Day schedule"
      nextStep={
        <Button asChild variant="secondary">
          <Link to="/venue">Plan your arrival</Link>
        </Button>
      }
    >
      <StoryIntro
        eyebrow="Schedule"
        title={<span id="schedule-title">The day unfolds</span>}
        lead="A simple sequence of moments for the whole family, from the first welcome to the final wave."
      >
        <Button asChild size="lg">
          <Link to="/rsvp">Open RSVP</Link>
        </Button>
      </StoryIntro>

      <div className={styles.meta}>
        <span>{formatEventDate(event)}</span>
        <span aria-hidden="true">·</span>
        <span>{formatTimezoneAbbr(event)}</span>
      </div>

      <KeepsakeCard tone="cream">
        <div className={styles.cardHeader}>
          <div>
            <p className="eyebrow">The morning map</p>
            <h2>Five moments, one bright beginning</h2>
          </div>
          <span className={styles.sun} aria-hidden="true">
            ✦
          </span>
        </div>
        <LiveRundown items={rundownFixture} timezone={event.timezone} />
      </KeepsakeCard>

      <KeepsakeCard tone="mint">
        <div className={styles.closing}>
          <div>
            <p className="eyebrow">Keep your place</p>
            <h2>Ready to join the journey?</h2>
            <p>Save the date, then tell us who will be there to celebrate.</p>
          </div>
          <ActionGroup ariaLabel="Schedule actions">
            <Button asChild>
              <Link to="/rsvp">Open RSVP</Link>
            </Button>
            <Button asChild variant="secondary">
              <Link to="/venue">Getting here</Link>
            </Button>
            <Button
              variant="ghost"
              onClick={() => downloadIcs(buildIcs(icsEvent), `${event.slug}.ics`)}
            >
              Download calendar
            </Button>
            <Button asChild variant="ghost">
              <a href={googleCalendarUrl(icsEvent)} target="_blank" rel="noreferrer noopener">
                Google Calendar
              </a>
            </Button>
          </ActionGroup>
        </div>
      </KeepsakeCard>
    </GuestPageFrame>
  );
}
