import { useEffect, useId, useMemo, useRef, useState } from 'react';
import type { KeyboardEvent as ReactKeyboardEvent } from 'react';
import { Dialog } from '@/components/feedback/Dialog';
import { journeyNavGroups, journeyNavigation } from '@/content/navigation';
import type { JourneyNavItem } from '@/content/navigation';
import { filterJourneyNavigation } from '@/lib/navigation/filterJourneyNavigation';
import styles from './JourneyCommandDialog.module.css';

export interface JourneyCommandDialogProps {
  open: boolean;
  query: string;
  onQueryChange: (query: string) => void;
  onClose: () => void;
  onNavigate: (item: JourneyNavItem) => void;
}

export function JourneyCommandDialog({
  open,
  query,
  onQueryChange,
  onClose,
  onNavigate,
}: JourneyCommandDialogProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const listboxId = useId();
  const [activeItemId, setActiveItemId] = useState<string | null>(null);

  const visibleItems = useMemo(() => filterJourneyNavigation(journeyNavigation, query), [query]);

  const visibleGroups = useMemo(
    () =>
      journeyNavGroups
        .map((group) => ({
          ...group,
          items: visibleItems.filter((item) => item.group === group.id),
        }))
        .filter((group) => group.items.length > 0),
    [visibleItems],
  );

  const activeIndex = visibleItems.findIndex((item) => item.id === activeItemId);
  const activeItem = activeIndex >= 0 ? visibleItems[activeIndex] : (visibleItems[0] ?? null);
  const resultCountLabel =
    visibleItems.length === 1 ? '1 destination ready' : `${visibleItems.length} destinations ready`;

  useEffect(() => {
    if (!open) return;
    inputRef.current?.focus();
  }, [open]);

  useEffect(() => {
    if (!open) return;
    setActiveItemId(visibleItems[0]?.id ?? null);
  }, [open, query, visibleItems]);

  function handleMove(direction: 1 | -1) {
    if (visibleItems.length === 0) return;
    if (!activeItem) {
      setActiveItemId(visibleItems[0].id);
      return;
    }

    const nextIndex =
      activeIndex >= 0
        ? (activeIndex + direction + visibleItems.length) % visibleItems.length
        : direction > 0
          ? 0
          : visibleItems.length - 1;

    setActiveItemId(visibleItems[nextIndex].id);
  }

  function handleKeyDown(event: ReactKeyboardEvent<HTMLInputElement>) {
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      handleMove(1);
      return;
    }

    if (event.key === 'ArrowUp') {
      event.preventDefault();
      handleMove(-1);
      return;
    }

    if (event.key === 'Enter' && activeItem) {
      event.preventDefault();
      onNavigate(activeItem);
    }
  }

  return (
    <Dialog
      open={open}
      title="Explore the journey"
      description="Browse chapters, planning details, and privacy-safe guest routes."
      onClose={onClose}
    >
      <div className={styles.shell}>
        <div className={styles.searchRow}>
          <label className={styles.searchLabel} htmlFor="journey-command-search">
            Search the journey
          </label>
          <div className={styles.searchField}>
            <input
              ref={inputRef}
              id="journey-command-search"
              className={styles.input}
              type="text"
              value={query}
              onChange={(event) => onQueryChange(event.target.value)}
              onKeyDown={handleKeyDown}
              aria-label="Search the journey"
              aria-controls={listboxId}
              aria-activedescendant={activeItem ? `${listboxId}-${activeItem.id}` : undefined}
              autoComplete="off"
              autoCapitalize="none"
              autoCorrect="off"
              spellCheck={false}
            />
            {query.trim() && visibleGroups.length > 0 ? (
              <button
                type="button"
                className={styles.clear}
                onClick={() => onQueryChange('')}
                aria-label="Clear search"
              >
                Clear
              </button>
            ) : null}
          </div>
        </div>

        <p className={styles.status} aria-live="polite">
          {resultCountLabel}
        </p>

        {visibleGroups.length > 0 ? (
          <div
            id={listboxId}
            className={styles.results}
            role="listbox"
            aria-label="Journey destinations"
          >
            {visibleGroups.map((group) => (
              <div
                key={group.id}
                className={styles.group}
                role="group"
                aria-labelledby={`${listboxId}-${group.id}`}
              >
                <header className={styles.groupHeader}>
                  <p id={`${listboxId}-${group.id}`} className={styles.groupLabel}>
                    {group.label}
                  </p>
                  <p className={styles.groupDetail}>{group.detail}</p>
                </header>

                <div className={styles.groupItems}>
                  {group.items.map((item) => {
                    const isActive = item.id === activeItem?.id;
                    const optionId = `${listboxId}-${item.id}`;
                    const index = journeyNavigation.findIndex((entry) => entry.id === item.id) + 1;

                    return (
                      <div
                        key={item.id}
                        id={optionId}
                        role="option"
                        aria-selected={isActive}
                        tabIndex={-1}
                        className={
                          isActive ? `${styles.option} ${styles.optionActive}` : styles.option
                        }
                        onMouseDown={(event) => event.preventDefault()}
                        onClick={() => onNavigate(item)}
                        onMouseEnter={() => setActiveItemId(item.id)}
                      >
                        <div className={styles.optionContent}>
                          <span className={styles.optionMeta}>
                            <span className={styles.optionIndex}>
                              {String(index).padStart(2, '0')}
                            </span>
                            <span className={styles.optionKind}>
                              {item.kind === 'anchor' ? 'Chapter stop' : 'Guest route'}
                            </span>
                          </span>
                          <span className={styles.optionBody}>
                            <span className={styles.optionLabel}>{item.label}</span>
                            <span className={styles.optionDescription}>{item.description}</span>
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className={styles.empty} role="status">
            <p className={styles.emptyTitle}>No journey stops match “{query.trim()}”.</p>
            <p className={styles.emptyCopy}>
              Try a chapter title, route name, or a practical keyword like map or RSVP.
            </p>
            <button type="button" className={styles.emptyAction} onClick={() => onQueryChange('')}>
              Clear search
            </button>
          </div>
        )}
      </div>
    </Dialog>
  );
}
