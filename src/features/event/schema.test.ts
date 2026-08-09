import { eventFixture } from '@/content/fixtures/event';
import { describe, expect, it } from 'vitest';
import { eventSchema } from './schema';

describe('eventSchema', () => {
  it('accepts the fictional fixture', () => {
    expect(eventSchema.safeParse(eventFixture).success).toBe(true);
  });

  it('rejects an invalid IANA timezone', () => {
    const result = eventSchema.safeParse({ ...eventFixture, timezone: 'Not/AZone' });
    expect(result.success).toBe(false);
  });

  it('rejects endAt not after startAt', () => {
    // startAt is 09:00+07:00; an earlier Jakarta time is invalid.
    const result = eventSchema.safeParse({
      ...eventFixture,
      endAt: '2026-06-12T08:00:00+07:00',
    });
    expect(result.success).toBe(false);
  });

  it('rejects datetimes without a UTC offset', () => {
    const result = eventSchema.safeParse({ ...eventFixture, startAt: '2026-06-12' });
    expect(result.success).toBe(false);
  });

  it('rejects an invalid URL for the map link', () => {
    const result = eventSchema.safeParse({ ...eventFixture, mapUrl: 'not-a-url' });
    expect(result.success).toBe(false);
  });
});
