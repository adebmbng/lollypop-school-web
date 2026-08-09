import { z } from 'zod';

/**
 * Consent-aware graduate profile. Only approved, PII-minimal fields are
 * modeled. Free-text fields are bounded and excluded from analytics. No
 * parent contact, exact birthdate, home details, or medical data.
 */
export const graduateProfileSchema = z.object({
  profileTokenHash: z.string().min(1),
  displayName: z.string().min(1).max(80),
  pronunciation: z.string().max(160).optional(),
  firstMemory: z.string().max(500).optional(),
  favoriteActivity: z.string().max(200).optional(),
  favoriteBook: z.string().max(200).optional(),
  favoriteColor: z.string().max(80).optional(),
  strength: z.string().max(200).optional(),
  dreamVignette: z.string().max(500).optional(),
  portraitUrl: z.string().optional(),
  portraitPlaceholder: z.boolean().default(false),
  colorTheme: z.enum(['story', 'sky', 'garden', 'ember']).default('story'),
  consentGranted: z.boolean(),
});

export const profileTimelineSchema = z.object({
  stages: z
    .array(
      z.object({
        label: z.string().min(1),
        summary: z.string().max(200),
      }),
    )
    .min(1),
});

export type GraduateProfile = z.infer<typeof graduateProfileSchema>;
export type ProfileTimeline = z.infer<typeof profileTimelineSchema>;
