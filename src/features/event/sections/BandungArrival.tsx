import { useRef } from 'react';
import { Button } from '@/components/primitives/Button';
import { useEnhancedMotion } from '@/lib/hooks/useEnhancedMotion';
import { useSceneParallax } from '@/lib/hooks/useSceneParallax';
import { mapsDirectionsUrl } from '@/lib/maps/directions';
import type { Event } from '../schema';
import styles from './BandungArrival.module.css';

/**
 * Mobile-first arrival helper (Phase 2A). Always shows the address and written
 * directions as plain text so a map failure never removes usable logistics;
 * the external map action is a convenience on top.
 */
export function BandungArrival({ event }: { event: Event }) {
  const cardRef = useRef<HTMLElement>(null);
  const enhancedMotion = useEnhancedMotion();
  useSceneParallax(cardRef, {
    maxOffset: 18,
    pointerStrength: 3,
    scrollStrength: 0.025,
  });

  const notes = event.publicMetadata?.venueNotes;
  const updates = event.publicMetadata?.updates ?? [];

  return (
    <section ref={cardRef} className={styles.card} aria-labelledby="arrival-heading">
      {enhancedMotion ? (
        <div className={styles.artwork} aria-hidden="true">
          <picture>
            <source
              media="(min-width: 720px)"
              srcSet="/generated/bandung-arrival-atmosphere.avif"
              type="image/avif"
            />
            <source
              media="(min-width: 720px)"
              srcSet="/generated/bandung-arrival-atmosphere.webp"
              type="image/webp"
            />
            <source srcSet="/generated/bandung-arrival-atmosphere-mobile.avif" type="image/avif" />
            <source srcSet="/generated/bandung-arrival-atmosphere-mobile.webp" type="image/webp" />
            <img
              src="/generated/bandung-arrival-atmosphere-mobile.png"
              alt=""
              width="1122"
              height="1402"
              loading="lazy"
              decoding="async"
            />
          </picture>
        </div>
      ) : null}
      <div className={styles.header}>
        <p className="eyebrow">Getting here</p>
        <h2 id="arrival-heading">{event.venueName}</h2>
      </div>

      <address className={styles.address}>{event.venueAddress}</address>

      <div className={styles.actions}>
        <Button asChild>
          <a href={event.mapUrl} target="_blank" rel="noreferrer noopener">
            Open in maps
          </a>
        </Button>
        <Button asChild variant="secondary">
          <a href={mapsDirectionsUrl(event.venueAddress)} target="_blank" rel="noreferrer noopener">
            Get directions
          </a>
        </Button>
      </div>

      {notes?.directionsNote ? (
        <div className={styles.block}>
          <h3>Written directions</h3>
          <p>{notes.directionsNote}</p>
        </div>
      ) : null}

      {notes?.transport ? (
        <div className={styles.block}>
          <h3>Public transport</h3>
          <p>{notes.transport}</p>
        </div>
      ) : null}

      {notes?.parking ? (
        <div className={styles.block}>
          <h3>Parking</h3>
          <p>{notes.parking}</p>
        </div>
      ) : null}

      <div className={styles.block}>
        <h3>Accessibility</h3>
        <p>{event.accessibilitySummary}</p>
      </div>

      {updates.length > 0 ? (
        <div className={styles.block}>
          <h3>Event updates</h3>
          {updates.map((u, i) => (
            <p key={i}>
              <strong>{u.title}:</strong> {u.body}
            </p>
          ))}
        </div>
      ) : null}
    </section>
  );
}
