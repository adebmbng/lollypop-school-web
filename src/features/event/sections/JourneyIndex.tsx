import { journeyChapters } from '@/content/fixtures/journey';
import styles from './JourneyIndex.module.css';

export function JourneyIndex() {
  return (
    <section className={styles.section} aria-labelledby="journey-index-heading">
      <div className="container">
        <div className={styles.intro}>
          <p className={styles.kicker}>The way forward</p>
          <h2 id="journey-index-heading">Five moments on one beautiful path</h2>
          <p className={styles.description}>
            Follow the little steps, bright discoveries, and big celebration that bring us to
            tomorrow.
          </p>
        </div>

        <nav className={styles.nav} aria-label="Journey chapters">
          <ol className={styles.list}>
            {journeyChapters.map((chapter, index) => (
              <li key={chapter.key} className={styles.item}>
                {index < journeyChapters.length - 1 ? (
                  <span
                    className={styles.connector}
                    data-journey-connector="true"
                    aria-hidden="true"
                  />
                ) : null}
                <a className={styles.link} href={`#chapter-${chapter.key}`}>
                  <span className={styles.marker} aria-hidden="true">
                    <span>{String(index + 1).padStart(2, '0')}</span>
                  </span>
                  <span className={styles.label}>
                    <span className={styles.theme}>{chapter.theme}</span>
                    <span className={styles.title}>{chapter.title}</span>
                  </span>
                </a>
              </li>
            ))}
          </ol>
        </nav>
      </div>
    </section>
  );
}
