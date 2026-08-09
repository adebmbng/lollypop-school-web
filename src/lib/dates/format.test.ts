import { eventFixture } from '@/content/fixtures/event';
import { describe, expect, it } from 'vitest';
import {
  formatEventDate,
  formatEventTimeRange,
  formatInTimezone,
  formatTimezoneAbbr,
} from './format';

describe('date formatting in the event timezone', () => {
  it('formats the full event date', () => {
    expect(formatEventDate(eventFixture)).toBe('Friday, June 12, 2026');
  });

  it('formats the event time range', () => {
    expect(formatEventTimeRange(eventFixture)).toBe('2:00 PM – 4:00 PM');
  });

  it('converts to another timezone correctly', () => {
    expect(
      formatInTimezone(eventFixture.startAt, 'America/Los_Angeles', {
        hour: 'numeric',
        minute: '2-digit',
      }),
    ).toBe('11:00 AM');
  });

  it('reports the IANA abbreviation at event start', () => {
    expect(formatTimezoneAbbr(eventFixture)).toBe('EDT');
  });

  it('throws on an unparseable date', () => {
    expect(() => formatInTimezone('not-a-date', 'America/New_York')).toThrow();
  });
});
