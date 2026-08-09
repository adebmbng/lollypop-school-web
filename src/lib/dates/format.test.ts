import { eventFixture } from '@/content/fixtures/event';
import { describe, expect, it } from 'vitest';
import type { Event } from '@/features/event/schema';
import {
  formatEventDate,
  formatEventTimeRange,
  formatInTimezone,
  formatTimezoneAbbr,
} from './format';

// A standalone en-US / New York event for stable classic assertions.
const enUsEvent: Pick<Event, 'startAt' | 'endAt' | 'timezone' | 'locale'> = {
  startAt: '2026-06-12T14:00:00-04:00',
  endAt: '2026-06-12T16:00:00-04:00',
  timezone: 'America/New_York',
  locale: 'en-US',
};

describe('date formatting in the event timezone (en-US)', () => {
  it('formats the full event date', () => {
    expect(formatEventDate(enUsEvent)).toBe('Friday, June 12, 2026');
  });

  it('formats the event time range', () => {
    expect(formatEventTimeRange(enUsEvent)).toBe('2:00 PM – 4:00 PM');
  });

  it('converts to another timezone correctly', () => {
    expect(
      formatInTimezone(enUsEvent.startAt, 'America/Los_Angeles', {
        hour: 'numeric',
        minute: '2-digit',
      }),
    ).toBe('11:00 AM');
  });

  it('reports the IANA abbreviation at event start', () => {
    expect(formatTimezoneAbbr(enUsEvent)).toBe('EDT');
  });

  it('throws on an unparseable date', () => {
    expect(() => formatInTimezone('not-a-date', 'America/New_York')).toThrow();
  });
});

describe('date formatting for Bandung (id-ID / Asia/Jakarta)', () => {
  it('formats the full event date in Indonesian', () => {
    expect(formatEventDate(eventFixture)).toBe('Jumat, 12 Juni 2026');
  });

  it('formats the event time range with Jakarta times', () => {
    expect(formatEventTimeRange(eventFixture)).toBe('9.00 – 11.00');
  });

  it('reports WIB as the timezone abbreviation', () => {
    expect(formatTimezoneAbbr(eventFixture)).toBe('WIB');
  });
});
