import type { JourneyStudioCategory, JourneyStudioItem } from '../catalog';
import type { StudioPaletteId } from '../studioTheme';
import styles from './StudioSidebar.module.css';

const CATEGORY_LABELS: Record<JourneyStudioCategory, string> = {
  story: 'Story chapters',
  plan: 'Plan the day',
  guest: 'Guest tools',
};

const CATEGORY_ORDER: readonly JourneyStudioCategory[] = ['story', 'plan', 'guest'];

export interface StudioSidebarProps {
  items: readonly JourneyStudioItem[];
  selectedId: string;
  palette: StudioPaletteId;
  open: boolean;
  onSelect: (item: JourneyStudioItem) => void;
  onBrowse: () => void;
  onOpenSearch: () => void;
  onCyclePalette: () => void;
  onClose: () => void;
}

export function StudioSidebar({
  items,
  selectedId,
  palette,
  open,
  onSelect,
  onBrowse,
  onOpenSearch,
  onCyclePalette,
  onClose,
}: StudioSidebarProps) {
  return (
    <aside
      className={open ? `${styles.sidebar} ${styles.sidebarOpen}` : styles.sidebar}
      aria-label="Journey Studio navigation"
    >
      <div className={styles.brandRow}>
        <button type="button" className={styles.brand} onClick={onBrowse}>
          <span className={styles.brandMark} aria-hidden="true">
            <span />
            <span />
          </span>
          <span>
            <strong>Journey Studio</strong>
            <small>ThreeUI reference layer</small>
          </span>
        </button>
        <button type="button" className={styles.close} onClick={onClose} aria-label="Close Studio menu">
          ×
        </button>
      </div>

      <div className={styles.sidebarBody}>
        <button type="button" className={styles.search} onClick={onOpenSearch}>
          <span className={styles.searchIcon} aria-hidden="true">
            ⌕
          </span>
          <span>Search scenes</span>
          <kbd>⌘ K</kbd>
        </button>

        <nav className={styles.nav} aria-label="Studio sections">
          <button type="button" className={`${styles.navItem} ${styles.navItemActive}`} onClick={onBrowse}>
            <span className={styles.navGlyph} aria-hidden="true">
              ◈
            </span>
            <span>Browse all scenes</span>
            <span className={styles.count}>{items.length}</span>
          </button>

          {CATEGORY_ORDER.map((category) => {
            const categoryItems = items.filter((item) => item.category === category);

            return (
              <section className={styles.group} key={category}>
                <h2>{CATEGORY_LABELS[category]}</h2>
                <div className={styles.groupItems}>
                  {categoryItems.map((item, index) => {
                    const active = selectedId === item.id;
                    return (
                      <button
                        type="button"
                        key={item.id}
                        className={active ? `${styles.navItem} ${styles.navItemSelected}` : styles.navItem}
                        aria-current={active ? 'page' : undefined}
                        onClick={() => onSelect(item)}
                      >
                        <span className={styles.itemIndex}>{String(index + 1).padStart(2, '0')}</span>
                        <span>{item.label}</span>
                        {item.variants.length > 1 ? (
                          <span className={styles.variantCount} aria-label={`${item.variants.length} variants`}>
                            {item.variants.length}
                          </span>
                        ) : null}
                      </button>
                    );
                  })}
                </div>
              </section>
            );
          })}
        </nav>
      </div>

      <div className={styles.footer}>
        <button type="button" className={styles.paletteButton} onClick={onCyclePalette}>
          <span className={styles.paletteDot} data-palette={palette} aria-hidden="true" />
          <span>
            <strong>{palette[0].toUpperCase() + palette.slice(1)}</strong>
            <small>Cycle Studio palette</small>
          </span>
          <span aria-hidden="true">↻</span>
        </button>
        <p>Public fixtures only · no private routes in the renderer</p>
      </div>
    </aside>
  );
}
