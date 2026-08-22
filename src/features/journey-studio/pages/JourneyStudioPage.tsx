import {
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent as ReactKeyboardEvent,
  type RefObject,
} from 'react';
import { Link } from 'react-router-dom';
import type { JourneySceneVariant, JourneyStudioItem } from '../catalog';
import { journeyStudioItems } from '../catalog';
import { filterJourneyStudioItems, type JourneyStudioCategoryFilter } from '../filterCatalog';
import { StudioBrowse } from '../components/StudioBrowse';
import { StudioDetail } from '../components/StudioDetail';
import { StudioSidebar } from '../components/StudioSidebar';
import type { StudioControlValues } from '../components/StudioControls';
import {
  cycleStudioPalette,
  getStudioPalette,
  readStudioPalette,
  saveStudioPalette,
  type StudioPaletteId,
} from '../studioTheme';
import styles from './JourneyStudioPage.module.css';

const DEFAULT_CONTROLS: StudioControlValues = {
  speed: 0.8,
  density: 1,
  orbitScale: 1,
};

interface StudioSearchDialogProps {
  dialogId: string;
  inputRef: RefObject<HTMLInputElement | null>;
  query: string;
  results: readonly JourneyStudioItem[];
  activeIndex: number;
  onQueryChange: (query: string) => void;
  onActiveChange: (index: number) => void;
  onSelect: (item: JourneyStudioItem) => void;
  onClose: () => void;
  onKeyDown: (event: ReactKeyboardEvent<HTMLDivElement>) => void;
}

function StudioSearchDialog({
  dialogId,
  inputRef,
  query,
  results,
  activeIndex,
  onQueryChange,
  onActiveChange,
  onSelect,
  onClose,
  onKeyDown,
}: StudioSearchDialogProps) {
  return (
    <div className={styles.dialogLayer}>
      <div className={styles.dialogScrim} aria-hidden="true" />
      <section
        className={styles.searchDialog}
        role="dialog"
        aria-modal="true"
        aria-labelledby={`${dialogId}-heading`}
        onKeyDown={onKeyDown}
      >
        <header className={styles.dialogHeader}>
          <div>
            <p className={styles.dialogEyebrow}>Command palette / public scenes</p>
            <h2 id={`${dialogId}-heading`}>Find a moment in the journey</h2>
          </div>
          <button
            type="button"
            className={styles.dialogClose}
            onClick={onClose}
            aria-label="Close search"
          >
            Esc
          </button>
        </header>
        <label className={styles.dialogSearchField}>
          <span aria-hidden="true">⌕</span>
          <span className="visually-hidden">Search scenes and tools</span>
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(event) => onQueryChange(event.target.value)}
            placeholder="Try ‘chapter’, ‘map’, ‘QR’, or ‘RSVP’"
            aria-label="Search scenes and tools"
            aria-controls={`${dialogId}-results`}
            autoComplete="off"
            spellCheck={false}
          />
          <kbd>⌘ K</kbd>
        </label>
        <div
          id={`${dialogId}-results`}
          className={styles.dialogResults}
          role="listbox"
          aria-label="Search results"
        >
          {results.length > 0 ? (
            results.map((item, index) => (
              <button
                type="button"
                role="option"
                aria-selected={index === activeIndex}
                className={
                  index === activeIndex
                    ? `${styles.searchResult} ${styles.searchResultActive}`
                    : styles.searchResult
                }
                key={item.id}
                onMouseEnter={() => onActiveChange(index)}
                onClick={() => onSelect(item)}
              >
                <span className={styles.searchResultIndex}>
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span className={styles.searchResultCopy}>
                  <strong>{item.label}</strong>
                  <small>
                    {item.category} · {item.description}
                  </small>
                </span>
                <span className={styles.searchResultArrow} aria-hidden="true">
                  ↗
                </span>
              </button>
            ))
          ) : (
            <p className={styles.dialogEmpty}>No public scene matches that search.</p>
          )}
        </div>
        <footer className={styles.dialogFooter}>
          <span>
            <kbd>↑</kbd>
            <kbd>↓</kbd> move
          </span>
          <span>
            <kbd>Enter</kbd> open
          </span>
          <span>
            <kbd>Esc</kbd> close
          </span>
        </footer>
      </section>
    </div>
  );
}

type StudioStyle = CSSProperties & {
  '--studio-background': string;
  '--studio-surface': string;
  '--studio-surface-raised': string;
  '--studio-text': string;
  '--studio-muted': string;
  '--studio-border': string;
  '--studio-accent': string;
  '--studio-accent-text': string;
  '--studio-highlight': string;
  '--studio-content-background': string;
};

function isEditableTarget(target: EventTarget | null): boolean {
  return (
    target instanceof HTMLElement &&
    (target.isContentEditable ||
      target.tagName === 'INPUT' ||
      target.tagName === 'TEXTAREA' ||
      target.tagName === 'SELECT')
  );
}

export default function JourneyStudioPage() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<JourneyStudioCategoryFilter>('all');
  const [selectedId, setSelectedId] = useState('wonder');
  const [selectedVariant, setSelectedVariant] = useState<JourneySceneVariant>('wonder');
  const [controls, setControls] = useState<StudioControlValues>(DEFAULT_CONTROLS);
  const [palette, setPalette] = useState<StudioPaletteId>(() => readStudioPalette());
  const [railOpen, setRailOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeSearchIndex, setActiveSearchIndex] = useState(0);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const searchTriggerRef = useRef<HTMLButtonElement>(null);
  const hadSearchOpenRef = useRef(false);
  const searchDialogId = useId();

  const selectedItem =
    journeyStudioItems.find((item) => item.id === selectedId) ?? journeyStudioItems[0];
  const filteredItems = useMemo(
    () => filterJourneyStudioItems(journeyStudioItems, query, category),
    [category, query],
  );
  const searchResults = useMemo(
    () => filterJourneyStudioItems(journeyStudioItems, searchQuery, 'all'),
    [searchQuery],
  );
  const paletteDefinition = getStudioPalette(palette);
  const studioStyle: StudioStyle = {
    '--studio-background': paletteDefinition.background,
    '--studio-surface': paletteDefinition.surface,
    '--studio-surface-raised': paletteDefinition.surfaceRaised,
    '--studio-text': paletteDefinition.text,
    '--studio-muted': paletteDefinition.mutedText,
    '--studio-border': paletteDefinition.border,
    '--studio-accent': paletteDefinition.accent,
    '--studio-accent-text': paletteDefinition.accentText,
    '--studio-highlight': paletteDefinition.highlight,
    '--studio-content-background': paletteDefinition.surfaceRaised,
  };

  useEffect(() => {
    if (!selectedItem || selectedItem.variants.includes(selectedVariant)) return;
    setSelectedVariant(selectedItem.variant);
  }, [selectedItem, selectedVariant]);

  useEffect(() => {
    if (searchOpen) {
      hadSearchOpenRef.current = true;
      searchInputRef.current?.focus();
    } else if (hadSearchOpenRef.current) {
      hadSearchOpenRef.current = false;
      searchTriggerRef.current?.focus({ preventScroll: true });
    }
  }, [searchOpen]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.defaultPrevented || searchOpen || isEditableTarget(event.target)) return;

      if ((event.ctrlKey || event.metaKey) && event.key.toLocaleLowerCase() === 'k') {
        event.preventDefault();
        setSearchQuery(query);
        setActiveSearchIndex(0);
        setSearchOpen(true);
      }

      if (event.key === '/' && !event.altKey && !event.ctrlKey && !event.metaKey) {
        event.preventDefault();
        setSearchQuery(query);
        setActiveSearchIndex(0);
        setSearchOpen(true);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [query, searchOpen]);

  function selectItem(item: JourneyStudioItem) {
    setSelectedId(item.id);
    setSelectedVariant(item.variant);
    setRailOpen(false);
  }

  function openSearch() {
    setRailOpen(false);
    setSearchQuery(query);
    setActiveSearchIndex(0);
    setSearchOpen(true);
  }

  function closeSearch() {
    setSearchOpen(false);
  }

  function selectSearchResult(item: JourneyStudioItem) {
    selectItem(item);
    setQuery('');
    setCategory('all');
    closeSearch();
  }

  function handleSearchKeyDown(event: ReactKeyboardEvent<HTMLDivElement>) {
    if (event.key === 'Escape') {
      event.preventDefault();
      closeSearch();
      return;
    }

    if (event.key === 'ArrowDown' && searchResults.length > 0) {
      event.preventDefault();
      setActiveSearchIndex((index) => (index + 1) % searchResults.length);
    }

    if (event.key === 'ArrowUp' && searchResults.length > 0) {
      event.preventDefault();
      setActiveSearchIndex((index) => (index - 1 + searchResults.length) % searchResults.length);
    }

    if (event.key === 'Enter' && searchResults[activeSearchIndex]) {
      event.preventDefault();
      selectSearchResult(searchResults[activeSearchIndex]);
    }
  }

  function handleControlChange(key: keyof StudioControlValues, value: number) {
    setControls((current) => ({ ...current, [key]: value }));
  }

  function resetControls() {
    setControls(DEFAULT_CONTROLS);
  }

  function cyclePalette() {
    const nextPalette = cycleStudioPalette(palette);
    setPalette(nextPalette);
    saveStudioPalette(nextPalette);
  }

  function browseAll() {
    setQuery('');
    setCategory('all');
    setRailOpen(false);
  }

  return (
    <div
      className={styles.studio}
      style={studioStyle}
      data-testid="journey-studio"
      data-studio-palette={palette}
    >
      <header className={styles.topbar}>
        <div className={styles.topbarInner}>
          <button
            type="button"
            className={styles.menuButton}
            aria-label="Open Studio menu"
            aria-expanded={railOpen}
            onClick={() => setRailOpen((open) => !open)}
          >
            <span aria-hidden="true">☰</span>
            <span>Menu</span>
          </button>
          <Link to="/" className={styles.studioBrand}>
            <span className={styles.brandOrb} aria-hidden="true" />
            <span>
              <strong>Journey Studio</strong>
              <small>Public scene system / 01</small>
            </span>
          </Link>
          <div className={styles.topbarActions}>
            <button
              ref={searchTriggerRef}
              type="button"
              className={styles.topbarButton}
              data-testid="studio-search-trigger"
              onClick={openSearch}
              aria-haspopup="dialog"
              aria-expanded={searchOpen}
            >
              <span aria-hidden="true">⌕</span>
              <span>Search</span>
              <kbd>⌘ K</kbd>
            </button>
            <button type="button" className={styles.topbarButton} onClick={cyclePalette}>
              <span className={styles.paletteMini} data-palette={palette} aria-hidden="true" />
              <span>{paletteDefinition.label}</span>
            </button>
            <Link className={styles.topbarCta} to="/rsvp">
              Open RSVP <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </div>
      </header>

      <div className={styles.workspace}>
        <StudioSidebar
          items={journeyStudioItems}
          selectedId={selectedId}
          palette={palette}
          open={railOpen}
          onSelect={selectItem}
          onBrowse={browseAll}
          onOpenSearch={openSearch}
          onCyclePalette={cyclePalette}
          onClose={() => setRailOpen(false)}
        />
        {railOpen ? (
          <button
            type="button"
            className={styles.railScrim}
            aria-label="Dismiss Studio menu"
            onClick={() => setRailOpen(false)}
          />
        ) : null}
        <section className={styles.mainPane} aria-label="Journey Studio workspace">
          <div className={styles.breadcrumbs}>
            <Link to="/">Event</Link>
            <span aria-hidden="true">/</span>
            <span>Studio</span>
            <span className={styles.breadcrumbMeta}>
              {journeyStudioItems.length} public scenes · {paletteDefinition.description}
            </span>
          </div>
          <div className={styles.contentGrid}>
            <StudioBrowse
              items={filteredItems}
              selectedId={selectedId}
              query={query}
              category={category}
              onQueryChange={setQuery}
              onCategoryChange={setCategory}
              onSelect={selectItem}
              onClear={browseAll}
            />
            {selectedItem ? (
              <StudioDetail
                item={selectedItem}
                variant={selectedVariant}
                options={controls}
                onVariantChange={setSelectedVariant}
                onControlChange={handleControlChange}
                onResetControls={resetControls}
              />
            ) : null}
          </div>
        </section>
      </div>

      {searchOpen ? (
        <StudioSearchDialog
          dialogId={searchDialogId}
          inputRef={searchInputRef}
          query={searchQuery}
          results={searchResults}
          activeIndex={activeSearchIndex}
          onQueryChange={(nextQuery) => {
            setSearchQuery(nextQuery);
            setActiveSearchIndex(0);
          }}
          onActiveChange={setActiveSearchIndex}
          onSelect={selectSearchResult}
          onClose={closeSearch}
          onKeyDown={handleSearchKeyDown}
        />
      ) : null}
    </div>
  );
}
