import { describe, expect, it } from 'vitest';
import { buildIdempotencyKey, buildSubmission, validateRsvp } from './rsvpValidation';
import type { RsvpDetails } from './schema';

const details: RsvpDetails = {
  mealChoice: 'classic',
  allergies: '',
  mobilityAssistance: false,
  note: '',
};

describe('validateRsvp', () => {
  it('requires at least one guest when attending', () => {
    const problems = validateRsvp('yes', [], details, 4);
    expect(problems.some((p) => p.field === 'guests')).toBe(true);
  });

  it('rejects more guests than the limit', () => {
    const problems = validateRsvp('yes', ['a', 'b', 'c', 'd', 'e'], details, 4);
    expect(problems.some((p) => p.field === 'guests' && /up to 4/.test(p.message))).toBe(true);
  });

  it('accepts a valid attendance with guests', () => {
    expect(validateRsvp('yes', ['a', 'b'], details, 4)).toEqual([]);
  });

  it('does not require guests when declining', () => {
    expect(validateRsvp('no', [], details, 4)).toEqual([]);
  });

  it('flags overlong free-text fields', () => {
    const longAllergies = { ...details, allergies: 'x'.repeat(281) };
    expect(validateRsvp('yes', ['a'], longAllergies, 4).some((p) => p.field === 'details')).toBe(
      true,
    );
  });
});

describe('buildIdempotencyKey', () => {
  it('is stable for the same scope and answer', () => {
    expect(buildIdempotencyKey('abc', 'yes')).toBe(buildIdempotencyKey('abc', 'yes'));
  });
});

describe('buildSubmission', () => {
  it('builds a valid submission', () => {
    const sub = buildSubmission('yes', ['a', 'b'], details, 4, 'abc');
    expect(sub.answer).toBe('yes');
    expect(sub.guests).toHaveLength(2);
    expect(sub.guests.every((g) => g.confirmed)).toBe(true);
    expect(sub.idempotencyKey).toBe('rsvp:abc:yes');
  });

  it('throws on invalid submission', () => {
    expect(() => buildSubmission('yes', [], details, 4, 'abc')).toThrow('Invalid RSVP');
  });
});
