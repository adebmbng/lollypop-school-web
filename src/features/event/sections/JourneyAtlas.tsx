import { Link } from 'react-router-dom';
import { Reveal } from '@/components/primitives/Reveal';
import { journeyNavigation } from '@/content/navigation';
import type { JourneyNavItem } from '@/content/navigation';
import styles from './JourneyAtlas.module.css';

function PracticalCard({ item }: { item: JourneyNavItem }) {
  return (
    <Link className={styles.card} to={item.to}>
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

function getAtlasPracticalItems() {
  return journeyNavigation.filter(
    (item): item is JourneyNavItem =>
      item.kind === 'route' &&
      typeof item.atlasCode === 'string' &&
      typeof item.atlasActionLabel === 'string',
  );
}

export function JourneyAtlas() {
  const practicalItems = getAtlasPracticalItems();

  return (
    <section className={styles.section} aria-labelledby="journey-atlas-heading">
      <div className="container">
        <div className={styles.intro}>
          <p className={styles.kicker}>Plan next</p>
          <h2 id="journey-atlas-heading">Plan the day at a glance</h2>
          <p className={styles.description}>
            Keep the practical stops close: the rundown, the arrival details, and the reply that
            saves your place.
          </p>
        </div>

        <ul className={styles.practicalList}>
          {practicalItems.map((item, index) => (
            <li className={styles.practicalItem} key={item.id}>
              <Reveal delay={index * 100}>
                <PracticalCard item={item} />
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
