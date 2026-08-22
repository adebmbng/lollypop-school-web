import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ActionGroup,
  GuestPageFrame,
  KeepsakeCard,
  StoryIntro,
  StoryState,
  TrustPanel,
} from '@/components/story';
import { Button } from '@/components/primitives/Button';
import { toDataUrl } from '@/lib/qr/qr';
import { profileRepository } from '@/lib/api/repositories';
import type { GraduateProfile, ProfileTimeline } from '../schema';
import { uniqueTimelineStages } from '../timeline';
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
    setState({ status: 'loading' });
    setQrUrl(null);

    profileRepository.resolveProfile(profileToken).then((res) => {
      if (cancelled) return;
      if (res.status === 'ok') {
        setState({ status: 'loaded', profile: res.profile, timeline: res.timeline });
      } else {
        setState({ status: res.status });
      }
    });

    return () => {
      cancelled = true;
    };
  }, [profileToken]);

  useEffect(() => {
    if (state.status !== 'loaded') return;

    let cancelled = false;
    const link = `${window.location.origin}/g/${profileToken}`;
    toDataUrl(link).then((url) => {
      if (!cancelled) setQrUrl(url);
    });

    return () => {
      cancelled = true;
    };
  }, [state.status, profileToken]);

  if (state.status === 'loading') {
    return (
      <GuestPageFrame theme="profile">
        <StoryState
          kind="loading"
          title="Opening a little story"
          description="Checking the private keepsake before we begin."
          headingLevel="h1"
        />
      </GuestPageFrame>
    );
  }

  if (state.status !== 'loaded') {
    const revoked = state.status === 'revoked';
    return (
      <GuestPageFrame theme="profile">
        <StoryState
          kind={revoked ? 'revoked' : 'invalid'}
          title={revoked ? 'This story has moved' : 'We could not find this profile'}
          description={
            revoked
              ? 'A newer private link may have been shared with you. Please use the latest one.'
              : 'The link may be mistyped or no longer active. No private profile details were opened.'
          }
          headingLevel="h1"
        >
          <Button asChild variant="secondary">
            <Link to="/">Back to the event</Link>
          </Button>
        </StoryState>
      </GuestPageFrame>
    );
  }

  const { profile, timeline } = state;
  const themeClass = styles[profile.colorTheme] ?? styles.story;
  const timelineStages = uniqueTimelineStages(timeline.stages);
  const fields: { label: string; value?: string }[] = [
    { label: 'Favorite activity', value: profile.favoriteActivity },
    { label: 'Favorite book', value: profile.favoriteBook },
    { label: 'Favorite color', value: profile.favoriteColor },
    { label: 'Something they love', value: profile.strength },
  ];

  return (
    <GuestPageFrame
      theme="profile"
      className={[styles.page, themeClass].join(' ')}
      ariaLabelledBy="profile-name"
      routeCode="PROFILE / 01"
      routeLabel="Graduate keepsake"
      nextStep={
        <Button asChild variant="secondary">
          <Link to="/privacy">Read the privacy promise</Link>
        </Button>
      }
    >
      <StoryIntro
        eyebrow="Graduate story"
        title={<span id="profile-name">{profile.displayName}</span>}
        lead="A small, consented chapter from the journey to tomorrow."
      >
        {profile.pronunciation ? (
          <span className={styles.pronunciation}>Pronounced {profile.pronunciation}</span>
        ) : null}
      </StoryIntro>

      <figure className={styles.stage}>
        <picture className={styles.stageArt} aria-hidden="true">
          <source srcSet="/generated/profile-stage.avif" type="image/avif" />
          <source srcSet="/generated/profile-stage.webp" type="image/webp" />
          <img src="/generated/profile-stage.png" alt="" width={1254} height={1254} />
        </picture>
        <div className={styles.portrait}>
          {!profile.portraitPlaceholder && profile.portraitUrl ? (
            <img
              src={profile.portraitUrl}
              alt={`Portrait of ${profile.displayName}`}
              width={800}
              height={800}
            />
          ) : (
            <img
              src="/generated/profile-placeholder.webp"
              alt={`Privacy-safe illustration for ${profile.displayName}`}
              width={1254}
              height={1254}
            />
          )}
        </div>
        <figcaption>
          {profile.portraitPlaceholder
            ? 'A privacy-safe illustration is shown until an approved portrait is available.'
            : 'A consented portrait from the graduate’s approved profile.'}
        </figcaption>
      </figure>

      <KeepsakeCard tone="violet">
        <p className="eyebrow">A keepsake for today</p>
        <h2>A small story, beautifully kept</h2>
        {profile.firstMemory ? (
          <section className={styles.memory} aria-labelledby="memory-title">
            <h3 id="memory-title">When I first arrived</h3>
            <p>{profile.firstMemory}</p>
          </section>
        ) : null}
      </KeepsakeCard>

      <KeepsakeCard tone="cream">
        <section aria-labelledby="likes-title">
          <p className="eyebrow">Little things they love</p>
          <h2 id="likes-title">A few favorites</h2>
          <dl className={styles.favorites}>
            {fields.map((field) => (
              <div key={field.label}>
                <dt>{field.label}</dt>
                <dd>{field.value || <span className={styles.missing}>To be added</span>}</dd>
              </div>
            ))}
          </dl>
        </section>
      </KeepsakeCard>

      <KeepsakeCard tone="coral">
        <section aria-labelledby="dream-title">
          <p className="eyebrow">Looking ahead</p>
          <h2 id="dream-title">A dream for tomorrow</h2>
          {profile.dreamVignette ? (
            <p className={styles.dreamText}>{profile.dreamVignette}</p>
          ) : (
            <p className={styles.missing}>This graduate is still dreaming…</p>
          )}
        </section>
      </KeepsakeCard>

      <KeepsakeCard tone="mint">
        <section aria-labelledby="timeline-title">
          <p className="eyebrow">The chapters so far</p>
          <h2 id="timeline-title">Their journey</h2>
          <ol className={styles.timeline}>
            {timelineStages.map((stage) => (
              <li key={stage.label}>
                <span className={styles.timelineMarker} aria-hidden="true" />
                <div>
                  <strong>{stage.label}</strong>
                  <p>{stage.summary}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>
      </KeepsakeCard>

      <KeepsakeCard tone="cream">
        <section className={styles.qrCard} aria-labelledby="qr-title">
          <picture className={styles.qrArt} aria-hidden="true">
            <source srcSet="/generated/qr-keepsake-frame.avif" type="image/avif" />
            <source srcSet="/generated/qr-keepsake-frame.webp" type="image/webp" />
            <img src="/generated/qr-keepsake-frame.png" alt="" width={1122} height={1402} />
          </picture>
          <div className={styles.qrCopy}>
            <p className="eyebrow">Share carefully</p>
            <h2 id="qr-title">Keep this story close</h2>
            {qrUrl ? (
              <img
                className={styles.qr}
                src={qrUrl}
                alt={`Private share code for ${profile.displayName}`}
                width={160}
                height={160}
              />
            ) : (
              <p role="status">Preparing the private share code…</p>
            )}
            <p className={styles.qrNote}>
              This code opens the approved story link. Please share it only with people your family
              trusts.
            </p>
          </div>
        </section>
      </KeepsakeCard>

      <TrustPanel title="Your privacy comes first">
        <p>
          This page shows only consented, age-appropriate details. The QR token is the private key;
          there is no public graduate directory and no camera image is stored.
        </p>
      </TrustPanel>

      <ActionGroup ariaLabel="Profile navigation" align="center">
        <Button asChild variant="ghost">
          <Link to="/privacy">Read the privacy promise</Link>
        </Button>
        <Button asChild variant="ghost">
          <Link to="/scan">Open another story</Link>
        </Button>
        <Button asChild variant="ghost">
          <Link to="/">Back to the event</Link>
        </Button>
      </ActionGroup>
    </GuestPageFrame>
  );
}
