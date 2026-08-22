import type { FormEvent } from 'react';
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from '@/components/primitives/Button';
import { GuestPageFrame, KeepsakeCard, StoryIntro, TrustPanel } from '@/components/story';
import { isValidTokenShape } from '../tokens';
import styles from './RsvpEntryPage.module.css';

export default function RsvpEntryPage() {
  const navigate = useNavigate();
  const [code, setCode] = useState('');
  const [error, setError] = useState<string | null>(null);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const normalizedCode = code.trim();
    if (!isValidTokenShape(normalizedCode)) {
      setError('Enter the invitation code exactly as provided by the school.');
      return;
    }
    setError(null);
    navigate(`/i/${normalizedCode}`);
  }

  return (
    <GuestPageFrame
      theme="invitation"
      ariaLabelledBy="rsvp-entry-title"
      routeCode="INVITE / 00"
      routeLabel="Private RSVP entry"
      nextStep={
        <Button asChild variant="secondary">
          <Link to="/schedule">Review the schedule first</Link>
        </Button>
      }
    >
      <StoryIntro
        eyebrow="Private RSVP"
        title={<span id="rsvp-entry-title">Begin your private journey</span>}
        lead="Use the invitation link from Lollypop Preschool Bandung, or paste the invitation code here to open your private RSVP."
      />

      <KeepsakeCard tone="coral">
        <form className={styles.form} onSubmit={handleSubmit} noValidate>
          <div className={styles.formHeader}>
            <p className="eyebrow">Your journey key</p>
            <h2>Open the invitation made for your family</h2>
          </div>
          <label className={styles.label} htmlFor="invitation-code">
            Invitation code
          </label>
          <input
            id="invitation-code"
            className={styles.input}
            value={code}
            onChange={(event) => {
              setCode(event.target.value);
              setError(null);
            }}
            autoComplete="off"
            autoCapitalize="none"
            autoCorrect="off"
            spellCheck={false}
            aria-invalid={error ? 'true' : undefined}
            aria-describedby={error ? 'invitation-code-error' : undefined}
          />
          {error ? (
            <p id="invitation-code-error" className={styles.error} role="alert">
              {error}
            </p>
          ) : null}
          <Button type="submit" size="lg">
            Open invitation
          </Button>
        </form>
      </KeepsakeCard>

      <TrustPanel
        title="A private invitation"
        href="/venue"
        linkLabel="Contact the school for help"
      >
        <p>
          Your code is an invitation key, not a public name or profile. Keep it private and share it
          only with the people coming with you.
        </p>
      </TrustPanel>

      <p className={styles.help}>
        Don&apos;t have your link or code? <Link to="/venue">Contact the school</Link> for help.
      </p>
    </GuestPageFrame>
  );
}
