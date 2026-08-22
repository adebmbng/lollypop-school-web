import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { journeyHeaderNavigation } from '@/content/navigation';
import type { JourneyNavItem } from '@/content/navigation';
import { useMediaQuery } from '@/lib/hooks/useMediaQuery';
import { JourneyCommandDialog } from './JourneyCommandDialog';
import styles from './JourneyHeader.module.css';

/**
 * Global header with a "journey compass" brand mark. On mobile the primary
 * navigation collapses behind an accessible disclosure; it closes on route
 * change, Escape, or link activation, and respects the bottom safe-area.
 */
export function JourneyHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [exploreOpen, setExploreOpen] = useState(false);
  const [query, setQuery] = useState('');
  const menuRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const exploreTriggerRef = useRef<HTMLButtonElement>(null);
  const restoreExploreFocusRef = useRef(false);
  const isDesktop = useMediaQuery('(min-width: 640px)');
  const navigate = useNavigate();
  const { pathname, hash } = useLocation();

  // On mobile the nav collapses behind the toggle; on desktop it is always
  // visible. `hidden` is used so the collapsed menu leaves the a11y tree.
  const navHidden = !isDesktop && !menuOpen;

  const closeMenu = () => {
    setMenuOpen(false);
    toggleRef.current?.focus();
  };

  // Close the mobile menu when the route changes.
  useEffect(() => {
    setMenuOpen(false);
    setExploreOpen(false);
    setQuery('');
    restoreExploreFocusRef.current = false;
  }, [pathname, hash]);

  // Escape closes the mobile menu and returns focus to the toggle.
  useEffect(() => {
    if (!menuOpen) return;
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeMenu();
    };
    document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey);
    // closeMenu is stable across renders by construction.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [menuOpen]);

  // Move focus into the menu on open.
  useEffect(() => {
    if (!menuOpen) return;
    const firstLink = menuRef.current?.querySelector<HTMLAnchorElement>(`[data-menu-link="true"]`);
    firstLink?.focus();
  }, [menuOpen]);

  useEffect(() => {
    if (exploreOpen || !restoreExploreFocusRef.current) return;
    restoreExploreFocusRef.current = false;
    exploreTriggerRef.current?.focus({ preventScroll: true });
  }, [exploreOpen]);

  useEffect(() => {
    if (pathname === '/studio') return;

    const handleKey = (event: KeyboardEvent) => {
      if (event.defaultPrevented) return;

      const target = event.target;
      const isEditableTarget =
        target instanceof HTMLElement &&
        (target.isContentEditable ||
          target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT');

      if ((event.ctrlKey || event.metaKey) && event.key.toLocaleLowerCase() === 'k') {
        event.preventDefault();
        setExploreOpen(true);
        return;
      }

      if (event.key === '/' && !event.altKey && !event.ctrlKey && !event.metaKey) {
        if (isEditableTarget) return;
        event.preventDefault();
        setExploreOpen(true);
      }
    };

    document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey);
  }, [pathname]);

  function closeExplore({ restoreFocus = true }: { restoreFocus?: boolean } = {}) {
    restoreExploreFocusRef.current = restoreFocus;
    setExploreOpen(false);
    setQuery('');
  }

  function handleExploreNavigate(item: JourneyNavItem) {
    closeExplore();
    navigate(item.to);
  }

  return (
    <>
      <header className={styles.header}>
        <div className="container">
          <div className={styles.inner}>
            <NavLink to="/" end={true} className={styles.brand}>
              <span className={styles.compass} aria-hidden="true">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M12 2a4.5 4.5 0 0 0 3 7.8V19a2 2 0 1 1-6 0V9.8A4.5 4.5 0 0 0 12 2Z"
                    fill="currentColor"
                  />
                  <circle cx="12" cy="21" r="1" fill="currentColor" opacity="0.6" />
                  <path d="M12 9.5 14 14h-4l2-4.5Z" fill="var(--color-journey-coral)" />
                </svg>
              </span>
              <span className={styles.brandText}>
                <span className={styles.eyebrow}>Lollypop Preschool Bandung</span>
                <span className={styles.title}>The Journey to Tomorrow</span>
              </span>
            </NavLink>

            <nav
              id="primary-nav"
              ref={menuRef}
              aria-label="Primary"
              hidden={navHidden || undefined}
              className={menuOpen && !isDesktop ? `${styles.nav} ${styles.navOpen}` : styles.nav}
            >
              <ul className={styles.navList}>
                {journeyHeaderNavigation.map((item) => (
                  <li key={item.to}>
                    <NavLink
                      to={item.to}
                      end={item.to === '/'}
                      data-menu-link="true"
                      onClick={() => setMenuOpen(false)}
                      className={({ isActive }) =>
                        isActive ? `${styles.link} ${styles.linkActive}` : styles.link
                      }
                    >
                      {item.label}
                    </NavLink>
                  </li>
                ))}
              </ul>
            </nav>

            <div className={styles.actions}>
              <button
                ref={exploreTriggerRef}
                type="button"
                className={styles.explore}
                onClick={() => setExploreOpen(true)}
                aria-haspopup="dialog"
                aria-expanded={exploreOpen}
              >
                <span className={styles.exploreLabel}>Explore</span>
                <span className={styles.exploreHint} aria-hidden="true">
                  Ctrl/⌘K
                </span>
              </button>

              <Link to="/rsvp" className={styles.rsvp}>
                RSVP
              </Link>

              <button
                ref={toggleRef}
                type="button"
                className={styles.menuToggle}
                hidden={isDesktop || undefined}
                aria-expanded={menuOpen}
                aria-controls="primary-nav"
                aria-label="Menu"
                onClick={() => setMenuOpen((open) => !open)}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  {menuOpen ? (
                    <path d="M6 6l12 12M18 6 6 18" stroke="currentColor" strokeWidth="2" />
                  ) : (
                    <path d="M4 7h16M4 12h16M4 17h10" stroke="currentColor" strokeWidth="2" />
                  )}
                </svg>
              </button>
            </div>
          </div>
        </div>
      </header>

      <JourneyCommandDialog
        open={exploreOpen}
        query={query}
        onQueryChange={setQuery}
        onClose={() => closeExplore()}
        onNavigate={handleExploreNavigate}
      />
    </>
  );
}
