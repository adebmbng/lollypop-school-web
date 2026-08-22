import { afterEach, describe, expect, it, vi } from 'vitest';
import {
  canUseJourneyWebGL,
  getJourneyPixelRatio,
  shouldUseJourneyScene,
} from './capabilities';

function setMotionPreference(matches: boolean) {
  vi.stubGlobal('matchMedia', (query: string) => ({
    matches: query.includes('prefers-reduced-motion') ? matches : false,
    media: query,
    onchange: null,
    addEventListener: () => undefined,
    removeEventListener: () => undefined,
    addListener: () => undefined,
    removeListener: () => undefined,
    dispatchEvent: () => false,
  }));
}

function setNavigatorCapabilities({
  saveData = false,
  deviceMemory,
  hardwareConcurrency,
}: {
  saveData?: boolean;
  deviceMemory?: number;
  hardwareConcurrency?: number;
} = {}) {
  Object.defineProperty(navigator, 'connection', {
    configurable: true,
    value: { saveData },
  });
  Object.defineProperty(navigator, 'deviceMemory', {
    configurable: true,
    value: deviceMemory,
  });
  Object.defineProperty(navigator, 'hardwareConcurrency', {
    configurable: true,
    value: hardwareConcurrency,
  });
}

afterEach(() => {
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

describe('journey scene capabilities', () => {
  it('detects WebGL 2 without requiring a renderer', () => {
    const getContext = vi
      .spyOn(HTMLCanvasElement.prototype, 'getContext')
      .mockReturnValue({} as WebGL2RenderingContext);

    expect(canUseJourneyWebGL()).toBe(true);
    expect(getContext).toHaveBeenCalledWith('webgl2');
  });

  it('falls back when WebGL 2 is unavailable', () => {
    vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(null);

    expect(canUseJourneyWebGL()).toBe(false);
    expect(shouldUseJourneyScene()).toBe(false);
  });

  it('keeps the static scene for reduced-motion users', () => {
    vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(
      {} as WebGL2RenderingContext,
    );
    setMotionPreference(true);
    setNavigatorCapabilities({ deviceMemory: 8, hardwareConcurrency: 8 });

    expect(shouldUseJourneyScene()).toBe(false);
  });

  it('keeps the static scene for low-power or Save-Data environments', () => {
    vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(
      {} as WebGL2RenderingContext,
    );
    setMotionPreference(false);
    setNavigatorCapabilities({ saveData: true, deviceMemory: 8, hardwareConcurrency: 8 });

    expect(shouldUseJourneyScene()).toBe(false);
  });

  it('caps the renderer pixel ratio for a crisp but bounded canvas', () => {
    Object.defineProperty(window, 'devicePixelRatio', { configurable: true, value: 3 });

    expect(getJourneyPixelRatio()).toBe(1.5);
  });
});
