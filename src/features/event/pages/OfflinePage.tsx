import { Button } from '@/components/primitives/Button';
import { GuestPageFrame, KeepsakeCard, StoryIntro, TrustPanel } from '@/components/story';
import { Link } from 'react-router-dom';
import styles from './OfflinePage.module.css';

export default function OfflinePage() {
  return (
    <GuestPageFrame
      theme="offline"
      ariaLabelledBy="offline-title"
      routeCode="OFFLINE / 01"
      routeLabel="Cached essentials"
      nextStep={<p>Reconnect, then reopen the event page for the latest public details.</p>}
    >
      <StoryIntro
        eyebrow="A quiet pause"
        title={<span id="offline-title">You&apos;re offline</span>}
        lead="The journey can continue when your connection returns. A few essentials may still be close at hand."
      />

      <div className={styles.layout}>
        <KeepsakeCard tone="violet">
          <p className="eyebrow">Still with you</p>
          <h2>Cached essentials</h2>
          <ul>
            <li>The event shell and previously visited public details may remain available.</li>
            <li>Plain-text venue and contact details stay more useful than a map image.</li>
            <li>RSVP submissions, seat holds, and private token checks need a connection.</li>
          </ul>
        </KeepsakeCard>

        <KeepsakeCard tone="cream">
          <p className="eyebrow">Next step</p>
          <h2>Return when you&apos;re ready</h2>
          <p>Reconnect, then try the page again so the latest event information can load.</p>
          <Button asChild>
            <Link to="/">Back to the event</Link>
          </Button>
        </KeepsakeCard>
      </div>

      <TrustPanel title="What stays private">
        <p>
          Offline mode does not reveal private invitation or graduate profile data without a valid
          token and an authorized connection.
        </p>
      </TrustPanel>
    </GuestPageFrame>
  );
}
