import { Link } from 'react-router-dom';
import { journeyChapters } from '@/content/fixtures/journey';
import { journeyNavigation } from '@/content/navigation';
import type { JourneyChapter } from '@/content/fixtures/journey';
import type { JourneyNavItem } from '@/content/navigation';
import styles from './JourneyAtlas.module.css';

const chapterCodes = [
  '01 / BEGIN',
  '02 / STEP',
  '03 / DISCOVER',
  '04 / CELEBRATE',
  '05 / DREAM',
] as const;

const practicalCards = [
  { id: 'schedule', routeCode: 'PLAN / 01', action: 'Open schedule' },
  { id: 'venue', routeCode: 'PLAN / 02', action: 'Open venue' },
  { id: 'rsvp', routeCode: 'PLAN / 03', action: 'Open RSVP' },
] as const;

function getAnchorItem(chapter: JourneyChapter) {
  const item = journeyNavigation.find(
    (candidate) => candidate.kind === 'anchor' && candidate.id === chapter.key,
  );

  if (!item) {
    throw new Error(`Missing journey anchor navigation item for ${chapter.key}`);
  }

  return item;
}

function getPracticalItem(id: (typeof practicalCards)[number]['id']) {
  const item = journeyNavigation.find((candidate) => candidate.kind === 'route' && candidate.id === id);

  if (!item) {
    throw new Error(`Missing practical journey navigation item for ${id}`);
  }

  return item;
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
  index,
  item,
}: {
  chapter: JourneyChapter;
  index: number;
  item: JourneyNavItem;
}) {
  const href = item.to.replace(/^\/(?=#)/, '');

  return (
    <li className={index === 0 ? styles.featuredChapter : styles.chapterItem}>
      <a className={styles.card} href={href}>
        <div className={styles.previewFrame}>
          <span className={styles.previewMarker} aria-hidden="true" />
          <ChapterImage chapter={chapter} />
        </div>
        <div className={styles.cardBody}>
          <p className={styles.routeCode}>{chapterCodes[index]}</p>
          <p className={styles.theme}>{chapter.theme}</p>
          <h3>{chapter.title}</h3>
          <p className={styles.copy}>{chapter.copy}</p>
          <span className={styles.action}>Open chapter</span>
        </div>
      </a>
    </li>
  );
}

function PracticalCard({
  item,
  routeCode,
  action,
}: {
  item: JourneyNavItem;
  routeCode: string;
  action: string;
}) {
  return (
    <li className={styles.practicalItem}>
      <Link className={`${styles.card} ${styles.practicalCard}`} to={item.to}>
        <div className={styles.practicalMarker} aria-hidden="true">
          <span />
        </div>
        <div className={styles.cardBody}>
          <p className={styles.routeCode}>{routeCode}</p>
          <h3>{item.label}</h3>
          <p className={styles.copy}>{item.description}</p>
          <span className={styles.action}>{action}</span>
        </div>
      </Link>
    </li>
  );
}

export function JourneyAtlas() {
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
            {journeyChapters.map((chapter, index) => (
              <ChapterCard
                chapter={chapter}
                index={index}
                item={getAnchorItem(chapter)}
                key={chapter.key}
              />
            ))}
          </ol>

          <div className={styles.practicalPane}>
            <div className={styles.practicalIntro}>
              <p className={styles.kicker}>Practical route cards</p>
              <h3>Plan the day without hunting</h3>
            </div>
            <ul className={styles.practicalList}>
              {practicalCards.map(({ id, routeCode, action }) => (
                <PracticalCard
                  action={action}
                  item={getPracticalItem(id)}
                  key={id}
                  routeCode={routeCode}
                />
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
