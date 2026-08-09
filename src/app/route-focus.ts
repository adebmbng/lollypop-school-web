import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const ROUTE_TITLES: Array<[string, string]> = [
  ['/privacy', 'Privacy — Lollypop School Graduation'],
  ['/accessibility', 'Accessibility — Lollypop School Graduation'],
  ['/venue', 'Venue — Lollypop School Graduation'],
  ['/schedule', 'Schedule — Lollypop School Graduation'],
  ['/offline', 'Offline — Lollypop School Graduation'],
  ['/', 'The Journey to Tomorrow — Lollypop School Graduation'],
];

/**
 * Route-change focus management: restores scroll, sets a per-route document
 * title, and moves focus to the main landmark so keyboard and screen-reader
 * users know navigation succeeded.
 */
export function RouteFocusManager() {
  const { pathname } = useLocation();

  useEffect(() => {
    try {
      window.scrollTo(0, 0);
    } catch {
      // jsdom does not implement scrollTo; navigation still works in tests.
    }

    const match = ROUTE_TITLES.find(([prefix]) =>
      prefix === '/' ? pathname === '/' : pathname.startsWith(prefix),
    );
    if (match) {
      document.title = match[1];
    }

    const main = document.getElementById('main');
    if (main) {
      main.setAttribute('tabindex', '-1');
      main.focus({ preventScroll: true });
    }
  }, [pathname]);

  return null;
}
