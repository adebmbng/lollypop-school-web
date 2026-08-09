import type { GraduateProfile, ProfileTimeline } from '@/features/profile/schema';

/** Fictional graduate profile — clearly-labeled placeholder pending consent. */
export const profileFixture: GraduateProfile = {
  profileTokenHash: 'c0ffee00c0ffee00c0ffee00c0ffee00c0ffee00c0ffee00c0ffee00c0ffee00',
  displayName: 'Maya',
  pronunciation: 'MY-uh',
  firstMemory: 'Holding the big red ball in the sensory garden.',
  favoriteActivity: 'Building castles with the giant wooden blocks.',
  favoriteBook: 'The Very Hungry Caterpillar',
  favoriteColor: 'Sky blue',
  strength: 'Helping friends find their calm.',
  dreamVignette: 'Maya dreams of flying a rocket made of paper and stardust.',
  portraitUrl: undefined,
  portraitPlaceholder: true,
  colorTheme: 'sky',
  consentGranted: true,
};

export const profileTimelineFixture: ProfileTimeline = {
  stages: [
    { label: 'First steps here', summary: 'Arrived in the autumn, curious and bright-eyed.' },
    { label: 'Learning to share', summary: 'Found her favorite blocks and a new best friend.' },
    { label: 'Growing brave', summary: 'Led the class through the story corner.' },
    { label: 'Ready for tomorrow', summary: 'Graduating with a heart full of wonder.' },
  ],
};
