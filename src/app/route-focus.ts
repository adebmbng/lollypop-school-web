import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const ROUTE_TITLES: Array<[string, string]> = [
  ['/admin', 'Organizer access — Lollypop Preschool Bandung Graduation'],
  ['/rsvp', 'RSVP — Lollypop Preschool Bandung Graduation'],
  ['/privacy', 'Privacy — Lollypop Preschool Bandung Graduation'],
  ['/accessibility', 'Accessibility — Lollypop Preschool Bandung Graduation'],
  ['/venue', 'Venue — Lollypop Preschool Bandung Graduation'],
  ['/schedule', 'Schedule — Lollypop Preschool Bandung Graduation'],
  ['/offline', 'Offline — Lollypop Preschool Bandung Graduation'],
  ['/', 'The Journey to Tomorrow — Lollypop Preschool Bandung Graduation'],
];

/**
 * Personalized/token-gated routes must never be indexed. This mirrors the
 * hosting noindex header that production will enforce.
 */
const NOINDEX_ROUTE_PREFIXES = ['/i/', '/g/', '/admin', '/scan'];

function setRobotsMeta(noindex: boolean) {
  let meta = document.head.querySelector<HTMLMetaElement>('meta[name="robots"]');
  if (!meta) {
    meta = document.createElement('meta');
    meta.setAttribute('name', 'robots');
    document.head.appendChild(meta);
  }
  meta.setAttribute('content', noindex ? 'noindex, nofollow' : 'index, follow');
}

/**
 * Route-change focus management: restores scroll, sets a per-route document
 * title, applies the noindex rule for gated routes, and moves focus to the
 * main landmark so keyboard and screen-reader users know navigation
 * succeeded.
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

    setRobotsMeta(NOINDEX_ROUTE_PREFIXES.some((prefix) => pathname.startsWith(prefix)));

    const main = document.getElementById('main');
    if (main) {
      main.setAttribute('tabindex', '-1');
      main.focus({ preventScroll: true });
    }
  }, [pathname]);

  return null;
}
