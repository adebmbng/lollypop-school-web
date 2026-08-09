import { z } from 'zod';
import { isoDatetime } from '@/features/event/schema';

export const rundownIconKeySchema = z.enum(['doors', 'ceremony', 'class', 'party', 'farewell']);

export const rundownItemSchema = z
  .object({
    id: z.string().min(1),
    startsAt: isoDatetime,
    endsAt: isoDatetime,
    title: z.string().min(1),
    description: z.string(),
    locationLabel: z.string(),
    audienceLabel: z.string(),
    iconKey: rundownIconKeySchema,
  })
  .refine((item) => new Date(item.endsAt) > new Date(item.startsAt), {
    message: 'endsAt must be after startsAt',
    path: ['endsAt'],
  });

export const rundownSchema = z.array(rundownItemSchema);

export type RundownItem = z.infer<typeof rundownItemSchema>;
export type RundownIconKey = z.infer<typeof rundownIconKeySchema>;
