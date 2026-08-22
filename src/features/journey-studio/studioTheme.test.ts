import { afterEach, describe, expect, it, vi } from 'vitest';
import {
  DEFAULT_STUDIO_PALETTE,
  STUDIO_PALETTE_STORAGE_KEY,
  STUDIO_PALETTES,
  cycleStudioPalette,
  isStudioPalette,
  readStudioPalette,
  saveStudioPalette,
} from './studioTheme';

afterEach(() => {
  window.localStorage.clear();
  vi.restoreAllMocks();
});

describe('Studio palettes', () => {
  it('provides the three local palettes in a stable order', () => {
    expect(Object.keys(STUDIO_PALETTES)).toEqual(['night', 'paper', 'moss']);
    expect(Object.values(STUDIO_PALETTES).map((palette) => palette.label)).toEqual([
      'Night',
      'Paper',
      'Moss',
    ]);
  });

  it('validates palette ids without accepting arbitrary storage values', () => {
    expect(isStudioPalette('night')).toBe(true);
    expect(isStudioPalette('paper')).toBe(true);
    expect(isStudioPalette('moss')).toBe(true);
    expect(isStudioPalette('private')).toBe(false);
    expect(isStudioPalette(null)).toBe(false);
  });

  it('cycles forward and backward with wraparound', () => {
    expect(cycleStudioPalette('night')).toBe('paper');
    expect(cycleStudioPalette('moss')).toBe('night');
    expect(cycleStudioPalette('night', -1)).toBe('moss');
    expect(cycleStudioPalette('not-a-palette')).toBe('paper');
  });

  it('reads and writes a namespaced preference through the supplied storage', () => {
    const storage = {
      getItem: vi.fn().mockReturnValue('moss'),
      setItem: vi.fn(),
    };

    expect(readStudioPalette(storage)).toBe('moss');
    expect(saveStudioPalette('paper', storage)).toBe(true);
    expect(storage.setItem).toHaveBeenCalledWith(STUDIO_PALETTE_STORAGE_KEY, 'paper');
  });

  it('falls back safely for invalid or unavailable storage', () => {
    window.localStorage.setItem(STUDIO_PALETTE_STORAGE_KEY, 'not-a-palette');
    expect(readStudioPalette()).toBe(DEFAULT_STUDIO_PALETTE);

    const unavailableStorage = {
      getItem: () => {
        throw new Error('storage unavailable');
      },
      setItem: () => {
        throw new Error('storage unavailable');
      },
    };

    expect(readStudioPalette(unavailableStorage)).toBe(DEFAULT_STUDIO_PALETTE);
    expect(saveStudioPalette('paper', unavailableStorage)).toBe(false);
  });
});
