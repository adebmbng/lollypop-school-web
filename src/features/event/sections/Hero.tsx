import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/primitives/Button';
import { formatEventDate, formatEventTimeRange, formatTimezoneAbbr } from '@/lib/dates/format';
import { AmbientSparkles } from '@/lib/motion/AmbientSparkles';
import { usePauseOnHidden } from '@/lib/motion/pauseOnHidden';
import type { Event } from '../schema';
import styles from './Hero.module.css';

export function Hero({ event }: { event: Event }) {
  const heroRef = useRef<HTMLElement | null>(null);
  usePauseOnHidden(heroRef);

  return (
    <section ref={heroRef} className={styles.hero} aria-labelledby="hero-title">
      <AmbientSparkles />
      <div className={styles.media}>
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

      <div className={styles.content}>
        <p className="eyebrow">
          {event.schoolDisplayName} · {event.classDisplayName}
        </p>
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
      </div>
    </section>
  );
}
