import {
  GuestPageFrame,
  KeepsakeCard,
  StoryIntro,
  StoryState,
  TrustPanel,
} from '@/components/story';
import { Button } from '@/components/primitives/Button';
import { Link } from 'react-router-dom';
import { useEvent } from '../useEvent';
import styles from './AccessibilityPage.module.css';

export default function AccessibilityPage() {
  const { event, error } = useEvent();

  if (error) {
    return (
      <StoryState
        kind="error"
        title="Could not load accessibility details"
        description="Please try again shortly."
      />
    );
  }

  if (!event) {
    return (
      <StoryState
        kind="loading"
        title="Preparing a welcoming path"
        description="Gathering the event and venue accessibility details."
      />
    );
  }

  return (
    <GuestPageFrame
      theme="trust"
      ariaLabelledBy="accessibility-title"
      routeCode="TRUST / 02"
      routeLabel="Accessibility guide"
      nextStep={
        <Button asChild variant="secondary">
          <Link to="/venue">Check the venue plan</Link>
        </Button>
      }
    >
      <StoryIntro
        eyebrow="Accessibility"
        title={<span id="accessibility-title">Welcoming everyone</span>}
        lead="The event and this website are designed to keep the path clear for every family."
      />

      <div className={styles.grid}>
        <KeepsakeCard tone="mint">
          <p className="eyebrow">At the venue</p>
          <h2>Room for every arrival</h2>
          <p>{event.accessibilitySummary}</p>
          <p>
            Tell the organizers what would help when you RSVP, and we&apos;ll make sure there&apos;s
            a seat and a warm welcome waiting for you.
          </p>
        </KeepsakeCard>

        <KeepsakeCard tone="cream">
          <p className="eyebrow">On this website</p>
          <h2>Keyboard and focus</h2>
          <p>
            Every important action works with a keyboard, has a visible focus state, and is
            announced with clear headings and labels.
          </p>
        </KeepsakeCard>

        <KeepsakeCard tone="violet">
          <p className="eyebrow">Comfortable to read</p>
          <h2>Motion and readability</h2>
          <p>
            Text reflows at 200% zoom and on narrow phones. Full motion is available by default;
            your reduced-motion preference replaces movement with immediate, complete content.
          </p>
        </KeepsakeCard>

        <KeepsakeCard tone="coral">
          <p className="eyebrow">Always another way</p>
          <h2>Camera-free path</h2>
          <p>
            You can open a profile with a typed token, use the site with images blocked, and
            complete the guest journey without camera permission.
          </p>
        </KeepsakeCard>
      </div>

      <TrustPanel title="Questions or requests">
        <p>
          Contact {event.contactDisplayName} at <strong>{event.contactChannel}</strong> and
          we&apos;ll do our best to help.
        </p>
      </TrustPanel>
    </GuestPageFrame>
  );
}
