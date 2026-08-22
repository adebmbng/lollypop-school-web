import { Component, lazy, Suspense, useRef, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/primitives/Button';
import { formatEventDate, formatEventTimeRange, formatTimezoneAbbr } from '@/lib/dates/format';
import { useEnhancedMotion } from '@/lib/hooks/useEnhancedMotion';
import { AmbientSparkles } from '@/lib/motion/AmbientSparkles';
import { usePauseOnHidden } from '@/lib/motion/pauseOnHidden';
import { useSceneParallax } from '@/lib/hooks/useSceneParallax';
import type { Event } from '../schema';
import styles from './Hero.module.css';

const JourneyThreeScene = lazy(() =>
  import('@/features/journey-studio/three/JourneyThreeScene').then((module) => ({
    default: module.JourneyThreeScene,
  })),
);

interface ThreeSceneBoundaryProps {
  children: ReactNode;
}

interface ThreeSceneBoundaryState {
  hasError: boolean;
}

class ThreeSceneBoundary extends Component<ThreeSceneBoundaryProps, ThreeSceneBoundaryState> {
  state: ThreeSceneBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ThreeSceneBoundaryState {
    return { hasError: true };
  }

  render() {
    return this.state.hasError ? null : this.props.children;
  }
}

export function Hero({ event }: { event: Event }) {
  const heroRef = useRef<HTMLElement | null>(null);
  const sceneRef = useRef<HTMLDivElement | null>(null);
  const enhancedMotion = useEnhancedMotion();
  usePauseOnHidden(heroRef);
  useSceneParallax(sceneRef, {
    maxOffset: 30,
    pointerStrength: 5,
    scrollStrength: 0.045,
  });

  return (
    <section ref={heroRef} className={styles.hero} aria-labelledby="hero-title">
      <div ref={sceneRef} className={styles.scene} aria-hidden="true">
        <div className={`${styles.media} ${styles.sceneBack}`}>
          <picture>
            <source
              media="(min-width: 720px)"
              srcSet="/generated/hero-journey-desktop.avif"
              type="image/avif"
            />
            <source
              media="(min-width: 720px)"
              srcSet="/generated/hero-journey-desktop.webp"
              type="image/webp"
            />
            <source srcSet="/generated/hero-journey-mobile.avif" type="image/avif" />
            <source srcSet="/generated/hero-journey-mobile.webp" type="image/webp" />
            <img
              src="/generated/hero-journey-mobile.png"
              alt=""
              width="1122"
              height="1402"
              fetchPriority="high"
              decoding="async"
            />
          </picture>
        </div>
        <div className={styles.sceneMid}>
          <AmbientSparkles />
        </div>
        {enhancedMotion ? (
          <ThreeSceneBoundary>
            <Suspense fallback={null}>
              <JourneyThreeScene
                className={styles.threeScene}
                layout="fill"
                label="A softly moving constellation path"
                variant="wonder"
                speed={0.7}
                density={0.9}
                orbitScale={1}
                interactive={true}
              />
            </Suspense>
          </ThreeSceneBoundary>
        ) : null}
        {enhancedMotion ? (
          <div className={styles.sceneFront}>
            <img
              className={styles.cloudSticker}
              src="/generated/motion-cloud-cream.webp"
              alt=""
              width="405"
              height="279"
              loading="lazy"
              decoding="async"
            />
            <img
              className={styles.airplaneSticker}
              src="/generated/motion-airplane-blue.webp"
              alt=""
              width="385"
              height="235"
              loading="lazy"
              decoding="async"
            />
            <img
              className={styles.starSticker}
              src="/generated/motion-star-gold.webp"
              alt=""
              width="185"
              height="220"
              loading="lazy"
              decoding="async"
            />
          </div>
        ) : null}
      </div>

      <div className={styles.content}>
        <p className="eyebrow">
          {event.schoolDisplayName} · {event.classDisplayName}
        </p>
        <div
          className={styles.seal}
          aria-label={`A story in five turns — ${event.classDisplayName}`}
        >
          <span className={styles.sealOrbit} aria-hidden="true" />
          <span className={styles.sealKicker}>A story in five turns</span>
          <span className={styles.sealClass}>{event.classDisplayName}</span>
        </div>
        <h1 id="hero-title" className={styles.title}>
          {event.themeTitle}
        </h1>
        <p className={styles.deck}>{event.publicMetadata?.heroHeadline ?? event.description}</p>

        <svg className={styles.path} viewBox="0 0 300 24" aria-hidden="true">
          <path
            d="M2 20 C 60 4, 150 4, 298 12"
            fill="none"
            stroke="var(--color-accent-text)"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
        </svg>

        <dl className={styles.essentials}>
          <div>
            <dt>Date</dt>
            <dd>{formatEventDate(event)}</dd>
          </div>
          <div>
            <dt>Time</dt>
            <dd>
              {formatEventTimeRange(event)} {formatTimezoneAbbr(event)}
            </dd>
          </div>
          <div>
            <dt>Where</dt>
            <dd>{event.venueName}</dd>
          </div>
        </dl>

        <div className={styles.actions}>
          <Button asChild size="lg">
            <Link to="/rsvp">Reserve your place</Link>
          </Button>
          <Button asChild variant="secondary" size="lg">
            <Link to="/schedule">View schedule</Link>
          </Button>
        </div>

        <a className={styles.scrollCue} href="#journey-heading">
          <span>Begin the journey</span>
          <svg viewBox="0 0 20 28" aria-hidden="true">
            <path d="M10 2v21M3 16l7 8 7-8" />
          </svg>
        </a>
      </div>
    </section>
  );
}
