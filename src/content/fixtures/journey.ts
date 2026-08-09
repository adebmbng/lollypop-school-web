export interface JourneyChapterArt {
  webp: string;
  avif: string;
  fallback: string;
  width: number;
  height: number;
  alt: string;
  /** Optional mobile composition for panorama art. */
  mobileWebp?: string;
  mobileAvif?: string;
  mobileFallback?: string;
  mobileWidth?: number;
  mobileHeight?: number;
}

export interface JourneyChapter {
  key: 'wonder' | 'courage' | 'curiosity' | 'celebration' | 'possibility';
  theme: string;
  title: string;
  copy: string;
  art: JourneyChapterArt;
}

/**
 * The five emotional chapters of "The Journey to Tomorrow" (Section 2).
 * Artwork is fictional and pending organizer approval (see fixture policy).
 */
export const journeyChapters: JourneyChapter[] = [
  {
    key: 'wonder',
    theme: 'Wonder',
    title: 'A tiny beginning',
    copy: 'Dawn light, a first star, and a seed opening in a cradle of hills. Every great journey begins exactly here.',
    art: {
      webp: '/generated/chapter-01-beginning.webp',
      avif: '/generated/chapter-01-beginning.avif',
      fallback: '/generated/chapter-01-beginning.png',
      width: 1122,
      height: 1402,
      alt: 'A sunrise garden with a single guiding star and tiny footprints beginning a path.',
    },
  },
  {
    key: 'courage',
    theme: 'Courage',
    title: 'First steps',
    copy: 'Tiny shoes, a pinwheel, a path beginning to curve. One brave step becomes a hundred.',
    art: {
      webp: '/generated/chapter-02-first-steps.webp',
      avif: '/generated/chapter-02-first-steps.avif',
      fallback: '/generated/chapter-02-first-steps.png',
      width: 1122,
      height: 1402,
      alt: 'A garden trail with small shoes and a pinwheel where the journey path begins to curve.',
    },
  },
  {
    key: 'curiosity',
    theme: 'Curiosity',
    title: 'Learning and friendship',
    copy: 'Paper planes, crayon bridges, and constellations of new friends meet on a dozen paths.',
    art: {
      webp: '/generated/chapter-03-discovery.webp',
      avif: '/generated/chapter-03-discovery.avif',
      fallback: '/generated/chapter-03-discovery.png',
      width: 1536,
      height: 1024,
      alt: 'A joyful learning landscape where many paths meet among books, paper planes, and stars.',
    },
  },
  {
    key: 'celebration',
    theme: 'Celebration',
    title: 'Graduation day',
    copy: 'A glowing arch, caps like birds in the sky, and a joyful burst of confetti.',
    art: {
      webp: '/generated/chapter-04-graduation.webp',
      avif: '/generated/chapter-04-graduation.avif',
      fallback: '/generated/chapter-04-graduation.png',
      width: 1672,
      height: 941,
      alt: 'A radiant graduation arch framed by ribbons and confetti with caps rising into the sky.',
    },
  },
  {
    key: 'possibility',
    theme: 'Possibility',
    title: 'The dream ahead',
    copy: 'The path becomes a ribbon in the sky, branching toward science, art, care, and dreams not yet named.',
    art: {
      webp: '/generated/chapter-05-dreams.webp',
      avif: '/generated/chapter-05-dreams.avif',
      fallback: '/generated/chapter-05-dreams.png',
      width: 1915,
      height: 821,
      alt: 'A starry horizon where the journey ribbon branches toward observatories, gardens, and workshops.',
      mobileWebp: '/generated/chapter-05-dreams-mobile.webp',
      mobileAvif: '/generated/chapter-05-dreams-mobile.avif',
      mobileFallback: '/generated/chapter-05-dreams-mobile.png',
      mobileWidth: 1122,
      mobileHeight: 1402,
    },
  },
];
