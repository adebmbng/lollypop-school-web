import { Button } from '@/components/primitives/Button';
import { GuestPageFrame, KeepsakeCard, StoryIntro, TrustPanel } from '@/components/story';
import { Link } from 'react-router-dom';
import styles from './PrivacyPage.module.css';

export default function PrivacyPage() {
  return (
    <GuestPageFrame
      theme="trust"
      ariaLabelledBy="privacy-title"
      routeCode="TRUST / 01"
      routeLabel="Privacy promise"
      nextStep={
        <Button asChild variant="secondary">
          <Link to="/accessibility">Read accessibility commitments</Link>
        </Button>
      }
    >
      <StoryIntro
        eyebrow="Privacy"
        title={<span id="privacy-title">Your privacy, plainly</span>}
        lead="This site is built to protect children’s privacy first. Here is what that means in plain language."
      />

      <div className={styles.grid}>
        <KeepsakeCard tone="cream">
          <p className="eyebrow">Private by design</p>
          <h2>QR and token access</h2>
          <p>
            A graduate profile is shared only through a personal, revocable QR code or private link.
            The code contains a high-entropy token, not a child&apos;s name or personal details.
            Profiles are not listed publicly.
          </p>
        </KeepsakeCard>

        <KeepsakeCard tone="violet">
          <p className="eyebrow">Your choice</p>
          <h2>Camera stays local</h2>
          <p>
            The scanner starts only after you choose “Use camera”. It checks for a QR code on this
            device, never identifies a child, never compares faces, and never uploads or saves a
            camera frame. Manual code entry always works instead.
          </p>
        </KeepsakeCard>

        <KeepsakeCard tone="mint">
          <p className="eyebrow">Clear boundaries</p>
          <h2>What we never collect</h2>
          <ul>
            <li>A public directory of children or searchable profile names.</li>
            <li>Birthdates, home details, or camera images in generated art.</li>
            <li>Biometric identifiers, face embeddings, or advertising profiles.</li>
          </ul>
        </KeepsakeCard>

        <KeepsakeCard tone="coral">
          <p className="eyebrow">Questions</p>
          <h2>Talk to the school</h2>
          <p>
            Questions about privacy? Email <strong>info@lollypoppreschool.com</strong> and
            we&apos;ll help.
          </p>
          <Button asChild variant="secondary">
            <Link to="/accessibility">Accessibility commitments</Link>
          </Button>
        </KeepsakeCard>
      </div>

      <TrustPanel title="A private journey">
        <p>
          Token-backed pages reveal only the information authorized for that invitation or profile.
          Invalid, expired, or revoked links show no private content.
        </p>
      </TrustPanel>
    </GuestPageFrame>
  );
}
