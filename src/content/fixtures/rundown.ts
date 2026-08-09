import { rundownSchema } from '@/features/schedule/schema';
import type { RundownItem } from '@/features/schedule/schema';

/**
 * Fictional event rundown for the June 12, 2026 fixture. Parsed at module
 * load so an invalid schedule fails loudly in dev/CI.
 */
export const rundownFixture: RundownItem[] = rundownSchema.parse([
  {
    id: 'doors',
    startsAt: '2026-06-12T08:30:00+07:00',
    endsAt: '2026-06-12T09:00:00+07:00',
    title: 'Doors open',
    description: 'Arrive, find your seat, and settle in. A warm welcome awaits.',
    locationLabel: 'Main hall entrance',
    audienceLabel: 'Everyone',
    iconKey: 'doors',
  },
  {
    id: 'ceremony',
    startsAt: '2026-06-12T09:00:00+07:00',
    endsAt: '2026-06-12T09:45:00+07:00',
    title: 'Graduation ceremony',
    description: 'Songs, a few small speeches, and the walk across the stage.',
    locationLabel: 'Main hall',
    audienceLabel: 'Everyone',
    iconKey: 'ceremony',
  },
  {
    id: 'class-photos',
    startsAt: '2026-06-12T09:45:00+07:00',
    endsAt: '2026-06-12T10:15:00+07:00',
    title: 'Class photos',
    description: 'The graduating class gathers for group photos on the lawn.',
    locationLabel: 'Garden steps',
    audienceLabel: 'Everyone',
    iconKey: 'class',
  },
  {
    id: 'garden-party',
    startsAt: '2026-06-12T10:15:00+07:00',
    endsAt: '2026-06-12T10:45:00+07:00',
    title: 'Garden party',
    description: 'Cake, lemonade, and time to celebrate with family and friends.',
    locationLabel: 'Garden',
    audienceLabel: 'Everyone',
    iconKey: 'party',
  },
  {
    id: 'farewell',
    startsAt: '2026-06-12T10:45:00+07:00',
    endsAt: '2026-06-12T11:00:00+07:00',
    title: 'Farewell and pick-up',
    description: 'A gentle goodbye and dismissal for the day.',
    locationLabel: 'Garden',
    audienceLabel: 'Families',
    iconKey: 'farewell',
  },
]);
