import type { Event } from './schema';

/**
 * schema.org Event JSON-LD built from approved public facts only. Contact
 * details, tokens, and personal data are deliberately excluded.
 */
export function buildEventJsonLd(event: Event): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'Event',
    name: event.name,
    description: event.description,
    startDate: new Date(event.startAt).toISOString(),
    endDate: new Date(event.endAt).toISOString(),
    eventStatus: 'https://schema.org/EventScheduled',
    eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
    inLanguage: event.locale,
    location: {
      '@type': 'Place',
      name: event.venueName,
      address: {
        '@type': 'PostalAddress',
        streetAddress: event.venueAddress,
      },
    },
    organizer: {
      '@type': 'Organization',
      name: event.schoolDisplayName,
    },
  };
}
