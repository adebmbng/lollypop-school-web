import { useRef } from 'react';
import { Reveal } from '@/components/primitives/Reveal';
import { journeyChapters } from '@/content/fixtures/journey';
import { useEnhancedMotion } from '@/lib/hooks/useEnhancedMotion';
import type { JourneyChapter } from '@/content/fixtures/journey';
import { useSceneParallax } from '@/lib/hooks/useSceneParallax';
import styles from './JourneyChapters.module.css';

function ChapterArt({ chapter }: { chapter: JourneyChapter }) {
  const artRef = useRef<HTMLDivElement>(null);
  const enhancedMotion = useEnhancedMotion();
  useSceneParallax(artRef, {
    maxOffset: 28,
    pointerStrength: 4,
    scrollStrength: 0.035,
  });

  const { art } = chapter;

  return (
    <div ref={artRef} className={styles.art}>
      <div className={styles.artHalo} aria-hidden="true" />
      {art.mobileWebp ? (
        <picture>
          <source media="(min-width: 720px)" srcSet={art.avif} type="image/avif" />
          <source media="(min-width: 720px)" srcSet={art.webp} type="image/webp" />
          <source srcSet={art.mobileAvif} type="image/avif" />
          <source srcSet={art.mobileWebp} type="image/webp" />
          <img
            src={art.mobileFallback}
            alt={art.alt}
            width={art.mobileWidth}
            height={art.mobileHeight}
            loading="lazy"
            decoding="async"
          />
        </picture>
      ) : (
        <picture>
          <source srcSet={art.avif} type="image/avif" />
          <source srcSet={art.webp} type="image/webp" />
          <img
            src={art.fallback}
            alt={art.alt}
            width={art.width}
            height={art.height}
            loading="lazy"
            decoding="async"
          />
        </picture>
      )}
      {enhancedMotion ? (
        <div className={styles.artForeground} aria-hidden="true">
          <img
            className={styles.leafSticker}
            src="/generated/motion-leaf-lavender.webp"
            alt=""
            width="235"
            height="365"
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
  );
}

export function JourneyChapters() {
  return (
    <section className={styles.chapters} aria-labelledby="journey-heading">
      <div className="container">
        <Reveal>
          <p className="eyebrow">The journey</p>
          <h2 id="journey-heading" className={styles.heading}>
            Five chapters, one path
          </h2>
        </Reveal>

        <ol className={styles.list}>
          {journeyChapters.map((chapter, index) => (
            <li id={`chapter-${chapter.key}`} key={chapter.key} className={styles.item}>
              <div className={styles.artCol}>
                <Reveal delay={index % 2 === 0 ? 0 : 120}>
                  <ChapterArt chapter={chapter} />
                </Reveal>
              </div>
              <div className={styles.copyCol}>
                <Reveal delay={index % 2 === 0 ? 120 : 0}>
                  <div className={styles.copy}>
                    <p className={styles.counter}>
                      {String(index + 1).padStart(2, '0')} /{' '}
                      {String(journeyChapters.length).padStart(2, '0')}
                    </p>
                    <p className={styles.theme}>{chapter.theme}</p>
                    <h3>{chapter.title}</h3>
                    <p className={styles.text}>{chapter.copy}</p>
                  </div>
                </Reveal>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
