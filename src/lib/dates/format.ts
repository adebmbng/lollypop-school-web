import type { Event } from '@/features/event/schema';

export interface DateFormatOptions extends Intl.DateTimeFormatOptions {
  /** Format against this IANA timezone; defaults to the event timezone. */
  timezone?: string;
  /** BCP-47 locale; defaults to 'en-US'. */
  locale?: string;
}

/**
 * Format an ISO datetime string in an explicit IANA timezone using Intl.
 * Throws on an unparseable date so invalid config never reaches the UI.
 */
export function formatInTimezone(
  isoString: string,
  timezone: string,
  options: DateFormatOptions = {},
): string {
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) {
    throw new Error(`Invalid date: ${isoString}`);
  }
  const { locale = 'en-US', ...intlOptions } = options;
  return new Intl.DateTimeFormat(locale, { timeZone: timezone, ...intlOptions }).format(date);
}

export const EVENT_DATE_OPTIONS: Intl.DateTimeFormatOptions = {
  weekday: 'long',
  month: 'long',
  day: 'numeric',
  year: 'numeric',
};

export const EVENT_TIME_OPTIONS: Intl.DateTimeFormatOptions = {
  hour: 'numeric',
  minute: '2-digit',
};

/** "Friday, June 12, 2026" (or the equivalent in the event locale). */
export function formatEventDate(event: Pick<Event, 'startAt' | 'timezone' | 'locale'>): string {
  return formatInTimezone(event.startAt, event.timezone, {
    ...EVENT_DATE_OPTIONS,
    locale: event.locale,
  });
}

/**
 * "2:00 – 4:00 PM" for the event window (localized). The timezone
 * abbreviation is appended by the caller where space permits.
 */
export function formatEventTimeRange(
  event: Pick<Event, 'startAt' | 'endAt' | 'timezone' | 'locale'>,
): string {
  const start = formatInTimezone(event.startAt, event.timezone, {
    ...EVENT_TIME_OPTIONS,
    locale: event.locale,
  });
  const end = formatInTimezone(event.endAt, event.timezone, {
    ...EVENT_TIME_OPTIONS,
    locale: event.locale,
  });
  return `${start} – ${end}`;
}

/** The IANA timezone abbreviation at the event start, e.g. "WIB". */
export function formatTimezoneAbbr(event: Pick<Event, 'startAt' | 'timezone' | 'locale'>): string {
  const abbr = new Intl.DateTimeFormat(event.locale, {
    timeZone: event.timezone,
    timeZoneName: 'short',
  })
    .formatToParts(new Date(event.startAt))
    .find((part) => part.type === 'timeZoneName')?.value;
  return abbr ?? event.timezone;
}
