export const STUDIO_PALETTE_IDS = ['night', 'paper', 'moss'] as const;

export type StudioPaletteId = (typeof STUDIO_PALETTE_IDS)[number];

export interface StudioPaletteDefinition {
  readonly id: StudioPaletteId;
  readonly label: string;
  readonly description: string;
  readonly background: string;
  readonly surface: string;
  readonly surfaceRaised: string;
  readonly text: string;
  readonly mutedText: string;
  readonly border: string;
  readonly accent: string;
  readonly accentText: string;
  readonly highlight: string;
}

export const STUDIO_PALETTES = {
  night: {
    id: 'night',
    label: 'Night',
    description: 'Ink blue, soft cream, and a quiet constellation glow.',
    background: '#17152F',
    surface: '#24213F',
    surfaceRaised: '#302A50',
    text: '#FFF8EC',
    mutedText: '#D8D1E6',
    border: '#655B88',
    accent: '#F7688E',
    accentText: '#FFD8E3',
    highlight: '#F3C84B',
  },
  paper: {
    id: 'paper',
    label: 'Paper',
    description: 'Story cream and coral for a light editorial desk.',
    background: '#FFF8EC',
    surface: '#FFFCF7',
    surfaceRaised: '#FFF1D5',
    text: '#17152F',
    mutedText: '#5E5872',
    border: '#D9CDBB',
    accent: '#C23A5E',
    accentText: '#8B2845',
    highlight: '#B87900',
  },
  moss: {
    id: 'moss',
    label: 'Moss',
    description: 'Leafy greens and warm paper for a grounded studio view.',
    background: '#E9F2E6',
    surface: '#F7FBF2',
    surfaceRaised: '#DCEAD5',
    text: '#17261F',
    mutedText: '#4C6251',
    border: '#9CB6A1',
    accent: '#2E6B52',
    accentText: '#1D533D',
    highlight: '#B87816',
  },
} as const satisfies Record<StudioPaletteId, StudioPaletteDefinition>;

export const DEFAULT_STUDIO_PALETTE: StudioPaletteId = 'night';

/** Namespaced so the preference cannot collide with event or token data. */
export const STUDIO_PALETTE_STORAGE_KEY = 'lollypop:journey-studio:palette';
export const STUDIO_THEME_STORAGE_KEY = STUDIO_PALETTE_STORAGE_KEY;

export type StudioPaletteStorage = Pick<Storage, 'getItem' | 'setItem'>;

export function isStudioPalette(value: unknown): value is StudioPaletteId {
  return typeof value === 'string' && Object.prototype.hasOwnProperty.call(STUDIO_PALETTES, value);
}

export function getStudioPalette(value: unknown): StudioPaletteDefinition {
  const paletteId = isStudioPalette(value) ? value : DEFAULT_STUDIO_PALETTE;

  return STUDIO_PALETTES[paletteId];
}

export function cycleStudioPalette(current: unknown, step = 1): StudioPaletteId {
  const currentId = isStudioPalette(current) ? current : DEFAULT_STUDIO_PALETTE;
  const currentIndex = STUDIO_PALETTE_IDS.indexOf(currentId);
  const normalizedStep = Number.isFinite(step) ? Math.trunc(step) : 1;
  const nextIndex = (currentIndex + normalizedStep) % STUDIO_PALETTE_IDS.length;

  return STUDIO_PALETTE_IDS[(nextIndex + STUDIO_PALETTE_IDS.length) % STUDIO_PALETTE_IDS.length];
}

function browserStorage(): StudioPaletteStorage | null {
  if (typeof window === 'undefined') return null;

  try {
    return window.localStorage;
  } catch {
    return null;
  }
}

function resolveStorage(storage?: StudioPaletteStorage | null): StudioPaletteStorage | null {
  return storage ?? browserStorage();
}

export function readStudioPalette(storage?: StudioPaletteStorage | null): StudioPaletteId {
  const resolvedStorage = resolveStorage(storage);

  if (!resolvedStorage) return DEFAULT_STUDIO_PALETTE;

  try {
    const storedValue = resolvedStorage.getItem(STUDIO_PALETTE_STORAGE_KEY);

    return isStudioPalette(storedValue) ? storedValue : DEFAULT_STUDIO_PALETTE;
  } catch {
    return DEFAULT_STUDIO_PALETTE;
  }
}

export function saveStudioPalette(value: unknown, storage?: StudioPaletteStorage | null): boolean {
  if (!isStudioPalette(value)) return false;

  const resolvedStorage = resolveStorage(storage);

  if (!resolvedStorage) return false;

  try {
    resolvedStorage.setItem(STUDIO_PALETTE_STORAGE_KEY, value);
    return true;
  } catch {
    return false;
  }
}

export const getStoredStudioPalette = readStudioPalette;
export const setStoredStudioPalette = saveStudioPalette;
