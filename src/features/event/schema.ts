import { z } from 'zod';

/** ISO-8601 datetime with an explicit UTC offset (never a bare date). */
export const isoDatetime = z.iso.datetime({ offset: true });

export const eventStatusSchema = z.enum(['draft', 'published', 'changed', 'completed']);

const urlSchema = z.string().url();

/** Public event content model (development-task.md Section 9). */
export const eventSchema = z
  .object({
    id: z.string().min(1),
    slug: z.string().regex(/^[a-z0-9-]+$/, 'slug must be lowercase kebab-case'),
    name: z.string().min(1),
    themeTitle: z.string().min(1),
    schoolDisplayName: z.string().min(1),
    classDisplayName: z.string().min(1),
    description: z.string().min(1),
    startAt: isoDatetime,
    endAt: isoDatetime,
    timezone: z.string().refine((tz) => {
      try {
        new Intl.DateTimeFormat('en-US', { timeZone: tz }).format();
        return true;
      } catch {
        return false;
      }
    }, 'must be a valid IANA timezone'),
    doorsOpenAt: isoDatetime,
    rsvpDeadline: isoDatetime,
    venueName: z.string().min(1),
    venueAddress: z.string().min(1),
    mapUrl: urlSchema,
    contactDisplayName: z.string().min(1),
    contactChannel: z.string().min(1),
    dressGuidance: z.string(),
    arrivalGuidance: z.string(),
    accessibilitySummary: z.string(),
    locale: z.string().min(2),
    status: eventStatusSchema,
    seatingEnabled: z.boolean(),
    selfieRevealEnabled: z.boolean(),
    publicMetadata: z
      .object({
        heroHeadline: z.string().optional(),
        ogTitle: z.string().optional(),
        updates: z
          .array(
            z.object({
              title: z.string().min(1),
              body: z.string().min(1),
            }),
          )
          .optional(),
        venueNotes: z
          .object({
            parking: z.string().optional(),
            transport: z.string().optional(),
            directionsNote: z.string().optional(),
          })
          .optional(),
      })
      .optional(),
  })
  .refine((event) => new Date(event.endAt) > new Date(event.startAt), {
    message: 'endAt must be after startAt',
    path: ['endAt'],
  });

export type Event = z.infer<typeof eventSchema>;
export type EventStatus = z.infer<typeof eventStatusSchema>;
