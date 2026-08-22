import { journeyChapters } from '@/content/fixtures/journey';
import type { JourneyChapter } from '@/content/fixtures/journey';

export type JourneySceneVariant = JourneyChapter['key'];

export interface JourneySceneOptions {
  readonly variant: JourneySceneVariant;
  readonly speed: number;
  readonly density: number;
  readonly orbitScale: number;
  readonly interactive: boolean;
}

export const JOURNEY_SCENE_VARIANTS = [
  'wonder',
  'courage',
  'curiosity',
  'celebration',
  'possibility',
] as const satisfies readonly JourneySceneVariant[];

export type JourneyStudioCategory = 'story' | 'plan' | 'guest';

export const JOURNEY_STUDIO_CATEGORIES = ['story', 'plan', 'guest'] as const satisfies readonly JourneyStudioCategory[];

export type JourneyStudioControl = 'speed' | 'density' | 'orbitScale';

export const JOURNEY_STUDIO_CONTROLS = ['speed', 'density', 'orbitScale'] as const satisfies readonly JourneyStudioControl[];

export interface JourneyStudioItem {
  readonly id: string;
  readonly category: JourneyStudioCategory;
  readonly label: string;
  readonly description: string;
  readonly keywords: readonly string[];
  readonly variant: JourneySceneVariant;
  readonly thumbnail: string;
  readonly thumbnailAlt: string;
  readonly variants: readonly JourneySceneVariant[];
  readonly controls: readonly JourneyStudioControl[];
  /** Public route or same-page anchor used by the visible card action. */
  readonly to: string;
}

function chapterForVariant(variant: JourneySceneVariant): JourneyChapter {
  const chapter = journeyChapters.find((candidate) => candidate.key === variant);

  if (!chapter) {
    throw new Error(`Missing journey chapter fixture for variant: ${variant}`);
  }

  return chapter;
}

function thumbnailForVariant(variant: JourneySceneVariant): Pick<JourneyStudioItem, 'thumbnail' | 'thumbnailAlt'> {
  const chapter = chapterForVariant(variant);

  return {
    thumbnail: chapter.art.webp,
    thumbnailAlt: chapter.art.alt,
  };
}

const storyItems: readonly JourneyStudioItem[] = journeyChapters.map((chapter) => ({
  id: chapter.key,
  category: 'story',
  label: chapter.theme,
  description: chapter.copy,
  keywords: [chapter.theme, chapter.title, chapter.key, 'chapter', 'journey'],
  variant: chapter.key,
  ...thumbnailForVariant(chapter.key),
  variants: JOURNEY_SCENE_VARIANTS,
  controls: JOURNEY_STUDIO_CONTROLS,
  to: `/#chapter-${chapter.key}`,
}));

const practicalItems: readonly JourneyStudioItem[] = [
  {
    id: 'schedule',
    category: 'plan',
    label: 'Schedule',
    description: 'Trace the ceremony from arrival to the final celebration.',
    keywords: ['rundown', 'timeline', 'agenda', 'times', 'plan'],
    variant: 'celebration',
    ...thumbnailForVariant('celebration'),
    variants: JOURNEY_SCENE_VARIANTS,
    controls: JOURNEY_STUDIO_CONTROLS,
    to: '/schedule',
  },
  {
    id: 'venue',
    category: 'plan',
    label: 'Venue',
    description: 'Find the public event location, arrival guidance, and written directions.',
    keywords: ['location', 'directions', 'map', 'arrival', 'where'],
    variant: 'wonder',
    ...thumbnailForVariant('wonder'),
    variants: JOURNEY_SCENE_VARIANTS,
    controls: JOURNEY_STUDIO_CONTROLS,
    to: '/venue',
  },
  {
    id: 'rsvp',
    category: 'plan',
    label: 'RSVP',
    description: 'Reply to the invitation and keep your attendance details together.',
    keywords: ['reply', 'attend', 'attendance', 'guests', 'response'],
    variant: 'courage',
    ...thumbnailForVariant('courage'),
    variants: JOURNEY_SCENE_VARIANTS,
    controls: JOURNEY_STUDIO_CONTROLS,
    to: '/rsvp',
  },
  {
    id: 'scan',
    category: 'guest',
    label: 'Scan',
    description: 'Open a graduate profile from a QR card or a typed access code.',
    keywords: ['qr', 'profile', 'camera', 'code', 'graduate'],
    variant: 'curiosity',
    ...thumbnailForVariant('curiosity'),
    variants: JOURNEY_SCENE_VARIANTS,
    controls: JOURNEY_STUDIO_CONTROLS,
    to: '/scan',
  },
  {
    id: 'privacy',
    category: 'guest',
    label: 'Privacy',
    description: 'Understand token access, local camera processing, and guest choices.',
    keywords: ['safety', 'consent', 'camera', 'access', 'policy'],
    variant: 'possibility',
    ...thumbnailForVariant('possibility'),
    variants: JOURNEY_SCENE_VARIANTS,
    controls: JOURNEY_STUDIO_CONTROLS,
    to: '/privacy',
  },
];

/**
 * The browse order is intentional: the five emotional chapters form the
 * story spine, followed by the public planning and guest tools.
 */
export const journeyStudioItems: readonly JourneyStudioItem[] = [
  ...storyItems,
  ...practicalItems,
];
