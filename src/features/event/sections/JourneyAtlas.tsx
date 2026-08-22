import { Link } from 'react-router-dom';
import { journeyChapters } from '@/content/fixtures/journey';
import { journeyNavigation } from '@/content/navigation';
import type { JourneyChapter } from '@/content/fixtures/journey';
import type { JourneyNavItem } from '@/content/navigation';
import styles from './JourneyAtlas.module.css';

function getChapter(item: JourneyNavItem) {
  const chapter = journeyChapters.find((candidate) => candidate.key === item.id);

  if (!chapter) {
    throw new Error(`Missing chapter fixture for atlas navigation item ${item.id}`);
  }

  return chapter;
}

function ChapterImage({ chapter }: { chapter: JourneyChapter }) {
  const { art } = chapter;

  return (
    <picture className={styles.picture}>
      {art.mobileWebp ? (
        <>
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
        </>
      ) : (
        <>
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
        </>
      )}
    </picture>
  );
}

function ChapterCard({
  chapter,
  item,
}: {
  chapter: JourneyChapter;
  item: JourneyNavItem;
}) {
  return (
    <a className={styles.card} href={item.to}>
      <div className={styles.previewFrame}>
        <span className={styles.previewMarker} aria-hidden="true" />
        <ChapterImage chapter={chapter} />
      </div>
      <div className={styles.cardBody}>
        <p className={styles.routeCode}>{item.atlasCode}</p>
        <p className={styles.theme}>{chapter.theme}</p>
        <h3>{chapter.title}</h3>
        <p className={styles.copy}>{chapter.copy}</p>
        <span className={styles.action}>{item.atlasActionLabel}</span>
      </div>
    </a>
  );
}

function PracticalCard({ item }: { item: JourneyNavItem }) {
  return (
    <Link className={`${styles.card} ${styles.practicalCard}`} to={item.to}>
      <div className={styles.practicalMarker} aria-hidden="true">
        <span />
      </div>
      <div className={styles.cardBody}>
        <p className={styles.routeCode}>{item.atlasCode}</p>
        <h3>{item.label}</h3>
        <p className={styles.copy}>{item.description}</p>
        <span className={styles.action}>{item.atlasActionLabel}</span>
      </div>
    </Link>
  );
}

function getAtlasChapterItems() {
  return journeyNavigation.filter(
    (item): item is JourneyNavItem =>
      item.kind === 'anchor' &&
      typeof item.atlasCode === 'string' &&
      typeof item.atlasActionLabel === 'string',
  );
}

function getAtlasPracticalItems() {
  return journeyNavigation.filter(
    (item): item is JourneyNavItem =>
      item.kind === 'route' &&
      typeof item.atlasCode === 'string' &&
      typeof item.atlasActionLabel === 'string',
  );
}

export function JourneyAtlas() {
  const chapterItems = getAtlasChapterItems();
  const practicalItems = getAtlasPracticalItems();

  return (
    <section className={styles.section} aria-labelledby="journey-atlas-heading">
      <div className="container">
        <div className={styles.intro}>
          <p className={styles.kicker}>Browse first</p>
          <h2 id="journey-atlas-heading">Browse the journey atlas</h2>
          <p className={styles.description}>
            A quick index for the five story turns and the practical steps families reach most
            often.
          </p>
        </div>

        <div className={styles.layout}>
          <ol className={styles.chapterList}>
            {chapterItems.map((item, index) => (
              <li
                className={index === 0 ? styles.featuredChapter : styles.chapterItem}
                key={item.id}
              >
                <ChapterCard chapter={getChapter(item)} item={item} />
              </li>
            ))}
          </ol>

          <div className={styles.practicalPane}>
            <div className={styles.practicalIntro}>
              <p className={styles.kicker}>Practical route cards</p>
              <h3>Plan the day without hunting</h3>
            </div>
            <ul className={styles.practicalList}>
              {practicalItems.map((item) => (
                <li className={styles.practicalItem} key={item.id}>
                  <PracticalCard item={item} />
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
