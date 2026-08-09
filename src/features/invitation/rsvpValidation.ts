import type { Guest, RsvpDetails, RsvpSubmission } from './schema';

export type RsvpProblem =
  { field: 'guests'; message: string } | { field: 'details'; message: string };

/** Validate an RSVP before submission. */
export function validateRsvp(
  answer: 'yes' | 'no',
  confirmedGuestIds: string[],
  details: RsvpDetails,
  maxGuests: number,
): RsvpProblem[] {
  const problems: RsvpProblem[] = [];
  if (answer === 'yes') {
    if (confirmedGuestIds.length === 0) {
      problems.push({ field: 'guests', message: 'Please confirm at least one guest.' });
    }
    if (confirmedGuestIds.length > maxGuests) {
      problems.push({
        field: 'guests',
        message: `You can confirm up to ${maxGuests} guests.`,
      });
    }
  }
  if (details.allergies.length > 280) {
    problems.push({ field: 'details', message: 'Allergy information is too long.' });
  }
  if (details.note.length > 500) {
    problems.push({ field: 'details', message: 'Your note is too long.' });
  }
  return problems;
}

/** Build an idempotency key from a stable set of inputs (never the raw token). */
export function buildIdempotencyKey(greetingScope: string, answer: string): string {
  return `rsvp:${greetingScope}:${answer}`;
}

/** Reduce confirmed guests for submission. */
export function toSubmissionGuests(guests: Guest[], confirmedIds: string[]): Guest[] {
  return guests.map((g) => ({ ...g, confirmed: confirmedIds.includes(g.id) }));
}

export function buildSubmission(
  answer: 'yes' | 'no',
  confirmedGuestIds: string[],
  details: RsvpDetails,
  maxGuests: number,
  greetingScope: string,
): RsvpSubmission {
  const problems = validateRsvp(answer, confirmedGuestIds, details, maxGuests);
  if (problems.length > 0) {
    throw new Error('Invalid RSVP');
  }
  const guests = confirmedGuestIds.map((id) => ({ id, firstName: '', confirmed: true }));
  return {
    answer,
    guests,
    details,
    idempotencyKey: buildIdempotencyKey(greetingScope, answer),
  };
}
