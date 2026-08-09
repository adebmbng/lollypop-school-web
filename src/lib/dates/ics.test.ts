import { describe, expect, it } from 'vitest';
import { buildIcs, escapeIcsText, foldIcsLines, googleCalendarUrl, toIcsUtc } from './ics';

const sample = {
  uid: 'kg-graduation-2026@lollypop.example',
  summary: 'Kindergarten Graduation',
  description: 'The Journey to Tomorrow — with family and friends.',
  location: 'Lollypop Preschool Bandung, Jl. Cipaganti No. 47, Bandung',
  startAt: '2026-06-12T14:00:00-04:00',
  endAt: '2026-06-12T16:00:00-04:00',
};

describe('ics helpers', () => {
  it('escapes RFC 5545 special characters', () => {
    expect(escapeIcsText('a;b,c\\d\ne')).toBe('a\\;b\\,c\\\\d\\ne');
  });

  it('converts an offset datetime to UTC', () => {
    expect(toIcsUtc('2026-06-12T14:00:00-04:00')).toBe('20260612T180000Z');
  });

  it('folds long lines to 75 octets', () => {
    const folded = foldIcsLines(`SUMMARY:${'x'.repeat(120)}`);
    const lines = folded.split('\r\n');
    expect(lines.length).toBe(2);
    expect(lines[0].length).toBeLessThanOrEqual(75);
    expect(lines[1].startsWith(' ')).toBe(true);
  });

  it('builds a well-formed calendar with UTC timestamps', () => {
    const ics = buildIcs(sample, new Date('2026-06-01T00:00:00Z'));
    expect(ics).toContain('BEGIN:VCALENDAR');
    expect(ics).toContain('DTSTART:20260612T180000Z');
    expect(ics).toContain('DTEND:20260612T200000Z');
    expect(ics).toContain('DTSTAMP:20260601T000000Z');
    expect(ics).toContain('END:VCALENDAR');
  });

  it('builds a Google Calendar URL', () => {
    const url = googleCalendarUrl(sample);
    expect(url).toContain('calendar.google.com/calendar/render');
    expect(decodeURIComponent(url)).toContain('20260612T180000Z/20260612T200000Z');
    expect(url).toContain('action=TEMPLATE');
  });
});
