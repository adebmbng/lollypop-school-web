import { eventFixture } from '@/content/fixtures/event';
import { describe, expect, it } from 'vitest';
import { buildEventJsonLd } from './structured';

describe('buildEventJsonLd', () => {
  it('builds a schema.org Event from public facts only', () => {
    const ld = buildEventJsonLd(eventFixture);
    expect(ld['@type']).toBe('Event');
    expect(ld.name).toBe(eventFixture.name);
    expect(ld.location).toMatchObject({ name: eventFixture.venueName });
    expect(ld.organizer).toMatchObject({ name: eventFixture.schoolDisplayName });
    expect(new Date(String(ld.startDate))).toEqual(new Date(eventFixture.startAt));
  });

  it('never leaks contact, personal, or token data', () => {
    const ld = buildEventJsonLd(eventFixture);
    const raw = JSON.stringify(ld);
    expect(raw).not.toContain(eventFixture.contactChannel);
    expect(raw).not.toContain('token');
    expect(raw).not.toContain('allerg');
  });
});
