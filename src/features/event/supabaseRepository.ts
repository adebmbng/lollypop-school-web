import type { EventRepository } from './repository';
import { eventSchema } from './schema';
import type { Event } from './schema';

interface EventRow {
  slug: string;
  name: string;
  theme_title: string;
  description: string;
  start_at: string;
  end_at: string;
  timezone: string;
  venue_name: string;
  venue_address: string;
  map_url: string;
}

const CACHE_KEY = 'public-event:current';
const CACHE_TTL_MS = 1000 * 60 * 60 * 24; // 24h

function readCachedRow(): EventRow | null {
  try {
    const raw = window.localStorage.getItem(CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as { row: EventRow; savedAt: string };
    if (!parsed.row || !parsed.savedAt) return null;
    if (Date.now() - new Date(parsed.savedAt).getTime() > CACHE_TTL_MS) {
      window.localStorage.removeItem(CACHE_KEY);
      return null;
    }
    return parsed.row;
  } catch {
    return null;
  }
}

function writeCachedRow(row: EventRow): void {
  try {
    window.localStorage.setItem(
      CACHE_KEY,
      JSON.stringify({ row, savedAt: new Date().toISOString() }),
    );
  } catch {
    // Non-fatal; offline fallback just won't have a copy.
  }
}

function mapRow(row: EventRow): Event {
  const event = eventSchema.parse({
    id: row.slug,
    slug: row.slug,
    name: row.name,
    themeTitle: row.theme_title,
    schoolDisplayName: 'Lollypop Preschool Bandung',
    classDisplayName: 'Kindergarten Class of 2026',
    description: row.description,
    startAt: row.start_at,
    endAt: row.end_at,
    timezone: row.timezone,
    doorsOpenAt: row.start_at,
    rsvpDeadline: row.start_at,
    venueName: row.venue_name,
    venueAddress: row.venue_address,
    mapUrl: row.map_url,
    contactDisplayName: 'Lollypop Preschool Bandung',
    contactChannel: '0811 8818 188 · info@lollypoppreschool.com',
    dressGuidance: 'Event dress guidance is pending organizer confirmation.',
    arrivalGuidance:
      'Ceremony timing, parking, and drop-off arrangements require organizer confirmation.',
    accessibilitySummary:
      'Please contact the school before the event to confirm step-free access and any seating needs.',
    locale: 'id-ID',
    status: 'published',
    seatingEnabled: true,
    selfieRevealEnabled: false,
    // The event table stores the verified public address and map link. Do not
    // invent parking, transport, or access claims while event arrangements are
    // still awaiting organizer confirmation.
    publicMetadata: {
      heroHeadline: 'Every big dream begins with one tiny step.',
      ogTitle: 'The Journey to Tomorrow — Lollypop Preschool Bandung Graduation',
      venueNotes: {
        parking:
          'Parking and drop-off arrangements are event-specific; please confirm them with the school before attending.',
        transport:
          'Use the map link for current directions and allow extra time for traffic on Jalan Cipaganti.',
        directionsNote:
          'The ceremony venue is on the Lollypop Preschool Bandung school campus at Jl. Cipaganti No. 47, Bandung. Keep this address available if the map service is unavailable.',
      },
    },
  });
  return event as Event;
}

/**
 * Supabase-backed public event repository (get_event RPC, 0002).
 *
 * Caches the last-loaded public event in localStorage so previously loaded
 * logistics read offline (a no-store for personalized responses; the event is
 * public facts only). On network failure, falls back to the cached copy.
 */
export function createSupabaseEventRepository(): EventRepository {
  return {
    async getCurrentEvent() {
      const slug = (import.meta.env.VITE_DEFAULT_EVENT_SLUG as string) ?? 'kg-graduation-2026';
      const cached = readCachedRow();
      try {
        const url = import.meta.env.VITE_SUPABASE_URL as string;
        const anon = import.meta.env.VITE_SUPABASE_ANON_KEY as string;
        const res = await fetch(`${url}/rest/v1/rpc/get_event?p_slug=${encodeURIComponent(slug)}`, {
          headers: { apikey: anon, Authorization: `Bearer ${anon}` },
        });
        if (!res.ok) throw new Error('Event not found or misconfigured');
        const rows = (await res.json()) as EventRow[];
        if (!rows || rows.length === 0) {
          throw new Error('Event not found or misconfigured');
        }
        const row = rows[0];
        writeCachedRow(row);
        return mapRow(row);
      } catch (err) {
        if (cached) return mapRow(cached);
        throw err;
      }
    },
  };
}
