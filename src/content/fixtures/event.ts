import { eventSchema } from '@/features/event/schema';
import type { Event } from '@/features/event/schema';

/**
 * Fictional event fixture for Lollypop Preschool Bandung — every venue,
 * address, date, and contact value is invented and clearly marked as a
 * fixture. Replace with organizer-approved production data before launch (see
 * fixture policy). The school display name "Lollypop Preschool Bandung" is the
 * approved spelling and is covered by a content-integrity test.
 */
export const eventFixture: Event = eventSchema.parse({
  id: 'evt_kg_grad_2026',
  slug: 'kg-graduation-2026',
  name: 'Kindergarten Graduation Celebration',
  themeTitle: 'The Journey to Tomorrow',
  schoolDisplayName: 'Lollypop Preschool Bandung',
  classDisplayName: 'Kindergarten Class of 2026',
  description:
    'Join us for a joyful morning as our kindergarten graduates take their first big step toward tomorrow.',
  startAt: '2026-06-12T09:00:00+07:00',
  endAt: '2026-06-12T11:00:00+07:00',
  timezone: 'Asia/Jakarta',
  doorsOpenAt: '2026-06-12T08:30:00+07:00',
  rsvpDeadline: '2026-06-05T23:59:00+07:00',
  venueName: 'Rumah Tumbuh Aula (fictional)',
  venueAddress: 'Jalan Mawar Fiksi No. 12, Bandung (fictional)',
  mapUrl: 'https://example.com/map/rumah-tumbuh',
  contactDisplayName: 'Ibu Ratna, Kepala TK (fictional)',
  contactChannel: 'graduation@lollypop-bandung.example',
  dressGuidance: 'Sunday best. Kids are welcome to dress up as much as they like.',
  arrivalGuidance: 'Doors open 30 minutes before the ceremony. Please arrive by start time.',
  accessibilitySummary:
    'The hall is fully step-free with an accessible entrance, seating, and restrooms.',
  locale: 'id-ID',
  status: 'published',
  seatingEnabled: false,
  selfieRevealEnabled: false,
  publicMetadata: {
    heroHeadline: 'Every big dream begins with one tiny step.',
    ogTitle: 'The Journey to Tomorrow — Lollypop Preschool Bandung Graduation',
    updates: [
      {
        title: 'Info cuaca',
        body: 'Jika hujan, upacara dipindahkan ke aula dalam ruangan. Pantau halaman ini untuk pembaruan.',
      },
    ],
    venueNotes: {
      parking: 'Tersedia parkir gratis di halaman, dengan area khusus di dekat pintu masuk.',
      transport:
        'Dapat dijangkau dengan transportasi umum; dari halte terdekat berjalan kaki sekitar 10 menit.',
      directionsNote:
        'Dari pusat kota Bandung, arahkan ke Jalan Mawar. Aula berada di sisi kanan setelah jembatan, dengan pintu masuk bertingkat bebas.',
    },
  },
});
