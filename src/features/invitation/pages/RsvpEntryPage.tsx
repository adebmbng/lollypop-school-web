import type { FormEvent } from 'react';
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from '@/components/primitives/Button';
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
    <section className={styles.page} aria-labelledby="rsvp-entry-title">
      <p className="eyebrow">RSVP</p>
      <h1 id="rsvp-entry-title">Find your invitation</h1>
      <p className={styles.intro}>
        Use the invitation link from Lollypop Preschool Bandung, or paste the invitation code here
        to open your private RSVP.
      </p>

      <form className={styles.card} onSubmit={handleSubmit} noValidate>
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

      <p className={styles.help}>
        Don&apos;t have your link or code? <Link to="/venue">Contact the school</Link> for help.
      </p>
    </section>
  );
}
