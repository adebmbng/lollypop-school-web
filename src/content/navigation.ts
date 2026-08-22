import { journeyChapters } from '@/content/fixtures/journey';
import type { JourneyChapter } from '@/content/fixtures/journey';

export type JourneyNavGroupId = 'experience' | 'plan' | 'celebrate';

export interface JourneyNavGroup {
  id: JourneyNavGroupId;
  label: string;
  detail: string;
}

export interface JourneyNavItem {
  id: string;
  group: JourneyNavGroupId;
  label: string;
  description: string;
  to: string;
  keywords: readonly string[];
  kind: 'route' | 'anchor';
  atlasCode?: string;
  atlasActionLabel?: string;
}

export const journeyNavGroups: readonly JourneyNavGroup[] = [
  {
    id: 'experience',
    label: 'Experience the story',
    detail: 'Follow the five chapters that shape The Journey to Tomorrow.',
  },
  {
    id: 'plan',
    label: 'Plan your visit',
    detail: 'Find the essentials for timing, arrival, and practical help.',
  },
  {
    id: 'celebrate',
    label: 'Celebrate each graduate',
    detail: 'Open profile moments, privacy guidance, and keepsake-friendly tools.',
  },
];

const eventItem: JourneyNavItem = {
  id: 'event',
  group: 'experience',
  label: 'Event',
  description: 'Return to the landing page and browse the full journey from the opening scene.',
  to: '/',
  keywords: ['home', 'landing', 'journey', 'overview'],
  kind: 'route',
};

const studioItem: JourneyNavItem = {
  id: 'studio',
  group: 'experience',
  label: 'Studio',
  description: 'Browse the live ThreeUI-inspired journey scenes and their public controls.',
  to: '/studio',
  keywords: ['three', 'threejs', 'webgl', 'scene', 'components', 'live'],
  kind: 'route',
};

const chapterAtlasCodes: Record<JourneyChapter['key'], string> = {
  wonder: '01 / BEGIN',
  courage: '02 / STEP',
  curiosity: '03 / DISCOVER',
  celebration: '04 / CELEBRATE',
  possibility: '05 / DREAM',
};

const chapterItems: readonly JourneyNavItem[] = journeyChapters.map((chapter) => ({
  id: chapter.key,
  group: 'experience',
  label: chapter.title,
  description: chapter.copy,
  to: `/#chapter-${chapter.key}`,
  keywords: [chapter.theme, chapter.key, 'chapter', 'journey'],
  kind: 'anchor',
  atlasCode: chapterAtlasCodes[chapter.key],
  atlasActionLabel: 'Open chapter',
}));

const practicalItems: readonly JourneyNavItem[] = [
  {
    id: 'schedule',
    group: 'plan',
    label: 'Schedule',
    description: 'See the full event rundown, key times, and what to expect next.',
    to: '/schedule',
    keywords: ['calendar', 'timeline', 'rundown', 'agenda'],
    kind: 'route',
    atlasCode: 'PLAN / 01',
    atlasActionLabel: 'Open schedule',
  },
  {
    id: 'venue',
    group: 'plan',
    label: 'Venue',
    description: 'Find where to go, arrival guidance, and practical directions for families.',
    to: '/venue',
    keywords: ['where', 'location', 'directions', 'map'],
    kind: 'route',
    atlasCode: 'PLAN / 02',
    atlasActionLabel: 'Open venue',
  },
  {
    id: 'rsvp',
    group: 'plan',
    label: 'RSVP',
    description: 'Reply, review guest details, and keep your place on the journey.',
    to: '/rsvp',
    keywords: ['attend', 'reply', 'guests', 'attendance'],
    kind: 'route',
    atlasCode: 'PLAN / 03',
    atlasActionLabel: 'Open RSVP',
  },
  {
    id: 'scan',
    group: 'celebrate',
    label: 'Scan a graduate code',
    description: 'Open a graduate profile from a QR card or typed access code.',
    to: '/scan',
    keywords: ['qr', 'profile', 'camera', 'code'],
    kind: 'route',
  },
  {
    id: 'privacy',
    group: 'celebrate',
    label: 'Privacy',
    description: 'Read how invitation links, profile access, and camera moments stay privacy-safe.',
    to: '/privacy',
    keywords: ['policy', 'safety', 'camera', 'consent'],
    kind: 'route',
  },
  {
    id: 'accessibility',
    group: 'plan',
    label: 'Accessibility',
    description:
      'Check support details for step-free access, readable guidance, and help on arrival.',
    to: '/accessibility',
    keywords: ['access', 'support', 'wheelchair', 'assistance'],
    kind: 'route',
  },
  {
    id: 'offline',
    group: 'plan',
    label: 'Offline essentials',
    description: 'Keep the core event details handy when your connection disappears.',
    to: '/offline',
    keywords: ['download', 'connection', 'cached', 'backup'],
    kind: 'route',
  },
];

export const journeyNavigation: readonly JourneyNavItem[] = [
  eventItem,
  studioItem,
  ...chapterItems,
  ...practicalItems,
];

const JOURNEY_HEADER_IDS = ['event', 'schedule', 'venue', 'studio'] as const;

export const journeyHeaderNavigation: readonly JourneyNavItem[] = JOURNEY_HEADER_IDS.map((id) => {
  const item = journeyNavigation.find((candidate) => candidate.id === id);

  if (!item) {
    throw new Error(`Missing journey header navigation item: ${id}`);
  }

  return item;
});
