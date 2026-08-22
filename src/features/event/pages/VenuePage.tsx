import { Button } from '@/components/primitives/Button';
import { GuestPageFrame, KeepsakeCard, StoryIntro, StoryState } from '@/components/story';
import { Link } from 'react-router-dom';
import { useEvent } from '../useEvent';
import { BandungArrival } from '../sections/BandungArrival';
import styles from './VenuePage.module.css';

export default function VenuePage() {
  const { event, error } = useEvent();

  if (error) {
    return (
      <StoryState
        kind="error"
        title="Could not load venue details"
        description="Please try again shortly."
      />
    );
  }

  if (!event) {
    return (
      <StoryState
        kind="loading"
        title="Finding the way"
        description="Gathering the address, arrival notes, and accessibility details."
      />
    );
  }

  return (
    <GuestPageFrame
      theme="event"
      ariaLabelledBy="venue-title"
      routeCode="EVENT / 02"
      routeLabel="Venue guide"
      nextStep={
        <Button asChild variant="secondary">
          <Link to="/rsvp">Open the RSVP page</Link>
        </Button>
      }
    >
      <StoryIntro
        eyebrow="Venue"
        title={<span id="venue-title">Find your way here</span>}
        lead="A clear arrival plan for a bright morning at the Lollypop Preschool Bandung campus."
      >
        <Button asChild size="lg">
          <a href={event.mapUrl} target="_blank" rel="noreferrer noopener">
            Get directions
          </a>
        </Button>
      </StoryIntro>

      <div className={styles.layout}>
        <BandungArrival event={event} />
        <KeepsakeCard tone="mint">
          <p className="eyebrow">Getting ready</p>
          <h2>Arrival notes</h2>
          <h3>Leave room for a warm welcome</h3>
          <p>{event.arrivalGuidance}</p>
          <div className={styles.note}>
            <h3>What to wear</h3>
            <p>{event.dressGuidance}</p>
          </div>
          <div className={styles.note}>
            <h3>Need help?</h3>
            <p>
              {event.contactDisplayName}
              <br />
              {event.contactChannel}
            </p>
          </div>
          <Button asChild variant="secondary">
            <Link to="/accessibility">Read accessibility details</Link>
          </Button>
        </KeepsakeCard>
      </div>
    </GuestPageFrame>
  );
}
