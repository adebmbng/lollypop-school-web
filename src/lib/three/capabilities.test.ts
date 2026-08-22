import { afterEach, describe, expect, it, vi } from 'vitest';
import {
  canUseJourneyWebGL,
  getJourneyPixelRatio,
  shouldUseJourneyScene,
} from './capabilities';

const originalNavigatorDescriptors = {
  connection: Object.getOwnPropertyDescriptor(navigator, 'connection'),
  deviceMemory: Object.getOwnPropertyDescriptor(navigator, 'deviceMemory'),
  hardwareConcurrency: Object.getOwnPropertyDescriptor(navigator, 'hardwareConcurrency'),
};
const originalDevicePixelRatio = Object.getOwnPropertyDescriptor(window, 'devicePixelRatio');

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
  for (const [property, descriptor] of Object.entries(originalNavigatorDescriptors)) {
    if (descriptor) Object.defineProperty(navigator, property, descriptor);
    else Reflect.deleteProperty(navigator, property);
  }
  if (originalDevicePixelRatio) Object.defineProperty(window, 'devicePixelRatio', originalDevicePixelRatio);
  else Reflect.deleteProperty(window, 'devicePixelRatio');
});

describe('journey scene capabilities', () => {
  it('detects WebGL 2 without requiring a renderer', () => {
    vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(
      {} as WebGL2RenderingContext,
    );

    expect(canUseJourneyWebGL()).toBe(true);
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

  it('keeps the static scene for low-memory and low-CPU devices', () => {
    vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(
      {} as WebGL2RenderingContext,
    );
    setMotionPreference(false);

    setNavigatorCapabilities({ deviceMemory: 2, hardwareConcurrency: 8 });
    expect(shouldUseJourneyScene()).toBe(false);

    setNavigatorCapabilities({ deviceMemory: 8, hardwareConcurrency: 2 });
    expect(shouldUseJourneyScene()).toBe(false);
  });

  it('caps the renderer pixel ratio for a crisp but bounded canvas', () => {
    Object.defineProperty(window, 'devicePixelRatio', { configurable: true, value: 3 });

    expect(getJourneyPixelRatio()).toBe(1.5);
  });
});
