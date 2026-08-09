import { z } from 'zod';

export const rsvpAnswerSchema = z.enum(['yes', 'no']);

export const mealChoiceSchema = z.enum(['classic', 'vegetarian', 'vegan', 'none']);

/** Approved operational needs only — no sensitive free text beyond optional note. */
export const rsvpDetailsSchema = z.object({
  mealChoice: mealChoiceSchema,
  allergies: z.string().max(280).default(''),
  mobilityAssistance: z.boolean().default(false),
  note: z.string().max(500).default(''),
});

export const guestSchema = z.object({
  id: z.string().min(1),
  firstName: z.string().min(1).max(80),
  confirmed: z.boolean(),
});

/**
 * A household invitation as resolved by the server. Contact-less on purpose:
 * names appear only after a valid token resolves, and no PII goes in URLs.
 */
export const invitationSchema = z.object({
  invitationTokenHash: z.string().min(1),
  householdLabel: z.string().min(1),
  greetingNames: z.array(z.string().min(1)),
  rsvpDeadline: z.string().datetime(),
  eventSlug: z.string().min(1),
  maxGuests: z.number().int().positive(),
  guests: z.array(guestSchema),
  status: z.enum(['pending', 'accepted', 'declined']),
  submittedAt: z.string().datetime().nullable(),
});

export const rsvpSubmissionSchema = z.object({
  answer: rsvpAnswerSchema,
  guests: z.array(guestSchema),
  details: rsvpDetailsSchema.optional(),
  idempotencyKey: z.string().min(1),
});

export type RsvpAnswer = z.infer<typeof rsvpAnswerSchema>;
export type MealChoice = z.infer<typeof mealChoiceSchema>;
export type RsvpDetails = z.infer<typeof rsvpDetailsSchema>;
export type Guest = z.infer<typeof guestSchema>;
export type Invitation = z.infer<typeof invitationSchema>;
export type RsvpSubmission = z.infer<typeof rsvpSubmissionSchema>;
