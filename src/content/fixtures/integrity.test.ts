import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { eventFixture } from './event';
import { describe, expect, it } from 'vitest';

const ROOT = resolve(import.meta.dirname, '..', '..', '..');
const SCHOOL = 'Lollypop Preschool Bandung';

// Stale values that must never appear once the Bandung content slice is enabled.
const STALE_MARKERS = [
  'Lollypop School',
  'Old Demo School',
  'Old Demo Address',
  'America/New_York',
  'Ms. Rivera',
];

function read(path: string): string {
  return readFileSync(resolve(ROOT, path), 'utf8');
}

describe('Bandung content integrity', () => {
  it('the event fixture uses the approved school name and Asia/Jakarta timezone', () => {
    expect(eventFixture.schoolDisplayName).toBe(SCHOOL);
    expect(eventFixture.timezone).toBe('Asia/Jakarta');
    expect(eventFixture.locale).toBe('id-ID');
    expect(eventFixture.venueAddress).toContain('Jl. Cipaganti No. 47');
    expect(eventFixture.mapUrl).toContain('google.com/maps/search');
  });

  it('no stale school/city/venue/contact values in the event fixture', () => {
    const raw = JSON.stringify(eventFixture);
    for (const stale of STALE_MARKERS) {
      expect(raw).not.toContain(stale);
    }
  });

  it('the exact school name appears in primary public surfaces', () => {
    // Header brand, index metadata, manifest.
    expect(read('src/components/layout/JourneyHeader.tsx')).toContain(SCHOOL);
    expect(read('index.html')).toContain(SCHOOL);
    expect(read('public/manifest.webmanifest')).toContain(SCHOOL);
  });

  it('no stale school name in primary public surfaces', () => {
    for (const stale of ['Lollypop School', 'Old Demo School', 'Old Demo Address']) {
      expect(read('index.html')).not.toContain(stale);
      expect(read('public/manifest.webmanifest')).not.toContain(stale);
    }
  });

  it('ICS and directions values are derived from Bandung content', () => {
    // The event fixture drives ICS; assert the timezone is Jakarta throughout.
    expect(eventFixture.timezone).toBe('Asia/Jakarta');
    // Written directions are present for the arrival helper (map-failure safety).
    expect(eventFixture.publicMetadata?.venueNotes?.directionsNote?.length ?? 0).toBeGreaterThan(0);
  });
});
