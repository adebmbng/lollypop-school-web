import type { CSSProperties } from 'react';
import type { JourneyStudioCategoryFilter } from '../filterCatalog';
import type { JourneyStudioItem } from '../catalog';
import styles from './StudioBrowse.module.css';

const CATEGORY_FILTERS: readonly { id: JourneyStudioCategoryFilter; label: string }[] = [
  { id: 'all', label: 'All scenes' },
  { id: 'story', label: 'Story' },
  { id: 'plan', label: 'Plan' },
  { id: 'guest', label: 'Guest' },
];

export interface StudioBrowseProps {
  items: readonly JourneyStudioItem[];
  selectedId: string;
  query: string;
  category: JourneyStudioCategoryFilter;
  onQueryChange: (query: string) => void;
  onCategoryChange: (category: JourneyStudioCategoryFilter) => void;
  onSelect: (item: JourneyStudioItem) => void;
  onClear: () => void;
}

export function StudioBrowse({
  items,
  selectedId,
  query,
  category,
  onQueryChange,
  onCategoryChange,
  onSelect,
  onClear,
}: StudioBrowseProps) {
  return (
    <section className={styles.browse} aria-labelledby="studio-browse-heading">
      <header className={styles.header}>
        <div className={styles.headingCopy}>
          <p className={styles.eyebrow}>ThreeUI reference / public fixtures</p>
          <h1 id="studio-browse-heading">Browse the journey in motion</h1>
          <p>
            Explore the five story turns, then open the practical scenes that help every family
            arrive with confidence.
          </p>
        </div>
        <label className={styles.searchField}>
          <span className={styles.searchGlyph} aria-hidden="true">
            ⌕
          </span>
          <span className="visually-hidden">Search Studio scenes</span>
          <input
            type="search"
            value={query}
            onChange={(event) => onQueryChange(event.target.value)}
            placeholder={`Search ${items.length || 'Studio'} scenes`}
            aria-label="Search Studio scenes"
            autoComplete="off"
            spellCheck={false}
          />
          <kbd>/</kbd>
        </label>
      </header>

      <div className={styles.filterRow} role="group" aria-label="Filter Studio scenes">
        {CATEGORY_FILTERS.map((filter) => (
          <button
            type="button"
            key={filter.id}
            className={category === filter.id ? `${styles.filter} ${styles.filterActive}` : styles.filter}
            aria-pressed={category === filter.id}
            onClick={() => onCategoryChange(filter.id)}
          >
            {filter.label}
          </button>
        ))}
        <span className={styles.resultCount} aria-live="polite">
          {items.length} {items.length === 1 ? 'scene' : 'scenes'}
        </span>
      </div>

      {items.length > 0 ? (
        <div className={styles.grid}>
          {items.map((item, index) => {
            const selected = selectedId === item.id;
            return (
              <article
                key={item.id}
                className={selected ? `${styles.card} ${styles.cardSelected}` : styles.card}
                data-studio-card={item.id}
                style={{ '--card-index': index } as CSSProperties}
              >
                <button
                  type="button"
                  className={styles.cardButton}
                  aria-label={`${item.label}. ${item.description}`}
                  aria-pressed={selected}
                  onClick={() => onSelect(item)}
                >
                  <span className={styles.media} aria-hidden="true">
                    <img src={item.thumbnail} alt="" loading={index < 4 ? 'eager' : 'lazy'} decoding="async" />
                    <span className={styles.mediaOverlay} />
                    <span className={styles.mediaIndex}>{String(index + 1).padStart(2, '0')}</span>
                  </span>
                  <span className={styles.cardBody}>
                    <span className={styles.meta}>
                      <span>{item.category}</span>
                      <span>{item.variants.length} variants</span>
                    </span>
                    <strong>{item.label}</strong>
                    <span className={styles.description}>{item.description}</span>
                    <span className={styles.cardAction}>{selected ? 'Selected scene' : 'Open live preview'} <span aria-hidden="true">↗</span></span>
                  </span>
                </button>
              </article>
            );
          })}
        </div>
      ) : (
        <div className={styles.empty} role="status">
          <p className={styles.emptyCode}>NO MATCH / 0</p>
          <h2>No scenes match this view.</h2>
          <p>Try a chapter title, a planning detail, or a keyword such as map, QR, or RSVP.</p>
          <button type="button" onClick={onClear}>
            Clear filters
          </button>
        </div>
      )}
    </section>
  );
}
