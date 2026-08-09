import { useRef } from 'react';
import { Reveal } from '@/components/primitives/Reveal';
import { journeyChapters } from '@/content/fixtures/journey';
import type { JourneyChapter } from '@/content/fixtures/journey';
import { useParallax } from '@/lib/hooks/useParallax';
import styles from './JourneyChapters.module.css';

function ChapterArt({ chapter }: { chapter: JourneyChapter }) {
  const artRef = useRef<HTMLDivElement>(null);
  useParallax(artRef, 0.04);

  const { art } = chapter;

  return (
    <div ref={artRef} className={styles.art}>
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
            <li key={chapter.key} className={styles.item}>
              <div className={styles.artCol}>
                <Reveal delay={index % 2 === 0 ? 0 : 120}>
                  <ChapterArt chapter={chapter} />
                </Reveal>
              </div>
              <div className={styles.copyCol}>
                <Reveal delay={index % 2 === 0 ? 120 : 0}>
                  <div className={styles.copy}>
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
