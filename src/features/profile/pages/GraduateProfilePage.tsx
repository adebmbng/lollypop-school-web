import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Button } from '@/components/primitives/Button';
import { Skeleton } from '@/components/primitives/Skeleton';
import { toDataUrl } from '@/lib/qr/qr';
import { fixtureProfileRepository } from '../repository';
import type { GraduateProfile, ProfileTimeline } from '../schema';
import styles from './GraduateProfilePage.module.css';

type LoadState =
  | { status: 'loading' }
  | { status: 'loaded'; profile: GraduateProfile; timeline: ProfileTimeline }
  | { status: 'invalid' }
  | { status: 'revoked' };

export default function GraduateProfilePage() {
  const { profileToken = '' } = useParams();
  const [state, setState] = useState<LoadState>({ status: 'loading' });
  const [qrUrl, setQrUrl] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    fixtureProfileRepository.resolveProfile(profileToken).then((res) => {
      if (cancelled) return;
      if (res.status === 'ok')
        setState({ status: 'loaded', profile: res.profile, timeline: res.timeline });
      else setState({ status: res.status });
    });
    return () => {
      cancelled = true;
    };
  }, [profileToken]);

  // Generate a QR for the (reusable, policy-subject) profile link.
  useEffect(() => {
    if (state.status !== 'loaded') return;
    const link = `${window.location.origin}/g/${profileToken}`;
    toDataUrl(link).then(setQrUrl);
  }, [state, profileToken]);

  const profile = state.status === 'loaded' ? state.profile : null;
  const themeClass = profile ? (styles[profile.colorTheme] ?? styles.story) : styles.story;

  if (state.status === 'loading') {
    return (
      <div role="status" aria-label="Loading profile">
        <Skeleton height="12rem" width="100%" />
        <Skeleton height="1rem" width="60%" style={{ marginBlockStart: 'var(--space-4)' }} />
      </div>
    );
  }

  if (state.status !== 'loaded' || !profile) {
    return (
      <section className={styles.recovery} aria-labelledby="profile-recovery">
        <h1 id="profile-recovery">
          {state.status === 'revoked'
            ? 'This profile has been updated'
            : 'We could not find this profile'}
        </h1>
        <p>
          {state.status === 'revoked'
            ? 'A new profile may have been shared with you. Please use the latest link.'
            : 'The link may be mistyped or no longer active.'}
        </p>
        <Button asChild variant="secondary">
          <Link to="/">Back to the event</Link>
        </Button>
      </section>
    );
  }

  const fields: { label: string; value?: string }[] = [
    { label: 'Favorite activity', value: profile.favoriteActivity },
    { label: 'Favorite book', value: profile.favoriteBook },
    { label: 'Favorite color', value: profile.favoriteColor },
    { label: 'Something they love', value: profile.strength },
  ];

  return (
    <article className={`${styles.page} ${themeClass}`}>
      <header className={styles.header} aria-labelledby="profile-name">
        <p className="eyebrow">Graduate story</p>
        <h1 id="profile-name">{profile.displayName}</h1>
        {profile.pronunciation ? <p className={styles.pronounce}>{profile.pronunciation}</p> : null}
      </header>

      <div className={styles.portrait}>
        {!profile.portraitPlaceholder && profile.portraitUrl ? (
          <img
            src={profile.portraitUrl}
            alt={`Portrait of ${profile.displayName}`}
            width={800}
            height={800}
          />
        ) : (
          <div
            className={styles.placeholder}
            role="img"
            aria-label={`Illustrated portrait of ${profile.displayName}`}
          >
            <span>{profile.displayName.slice(0, 1)}</span>
          </div>
        )}
      </div>

      {profile.firstMemory ? (
        <section className={styles.memory} aria-labelledby="memory-title">
          <h2 id="memory-title">When I first arrived</h2>
          <p>{profile.firstMemory}</p>
        </section>
      ) : null}

      <section aria-labelledby="likes-title">
        <h2 id="likes-title">A few favorites</h2>
        <dl className={styles.favorites}>
          {fields.map((f) => (
            <div key={f.label}>
              <dt>{f.label}</dt>
              <dd>{f.value || <span className={styles.missing}>To be added</span>}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className={styles.dream} aria-labelledby="dream-title">
        <h2 id="dream-title">A dream for tomorrow</h2>
        {profile.dreamVignette ? (
          <p className={styles.dreamText}>{profile.dreamVignette}</p>
        ) : (
          <p className={styles.missing}>This graduate is still dreaming…</p>
        )}
      </section>

      <section aria-labelledby="timeline-title">
        <h2 id="timeline-title">Their journey</h2>
        <ol className={styles.timeline}>
          {state.status === 'loaded'
            ? state.timeline.stages.map((s, i) => (
                <li key={i}>
                  <strong>{s.label}</strong>
                  <p>{s.summary}</p>
                </li>
              ))
            : null}
        </ol>
      </section>

      <footer className={styles.footer}>
        {qrUrl ? (
          <div className={styles.qr}>
            <img
              src={qrUrl}
              alt={`Shareable link for ${profile.displayName}`}
              width={160}
              height={160}
            />
            <p>Scan to open this graduate&apos;s story.</p>
          </div>
        ) : null}
        <Button asChild variant="ghost">
          <Link to="/privacy">How your child&apos;s story is kept private</Link>
        </Button>
      </footer>
    </article>
  );
}
