import { describe, expect, it, vi } from 'vitest';

const { fakeRenderer, fakeRendererConstructor, FakeWebGLRenderer } = vi.hoisted(() => {
  const fakeRenderer = {
    setPixelRatio: vi.fn(),
    setClearColor: vi.fn(),
    setSize: vi.fn(),
    render: vi.fn(),
    dispose: vi.fn(),
  };
  const fakeRendererConstructor = vi.fn();
  class FakeWebGLRenderer {
    constructor(...args: unknown[]) {
      fakeRendererConstructor(...args);
    }

    setPixelRatio(value: number) {
      fakeRenderer.setPixelRatio(value);
    }

    setClearColor(...args: unknown[]) {
      fakeRenderer.setClearColor(...args);
    }

    setSize(...args: unknown[]) {
      fakeRenderer.setSize(...args);
    }

    render(...args: unknown[]) {
      fakeRenderer.render(...args);
    }

    dispose() {
      fakeRenderer.dispose();
    }
  }

  return { fakeRenderer, fakeRendererConstructor, FakeWebGLRenderer };
});

vi.mock('three', async () => {
  const actual = await vi.importActual<typeof import('three')>('three');
  return { ...actual, WebGLRenderer: FakeWebGLRenderer };
});

import {
  createJourneySceneRenderer,
  createJourneyParticlePositions,
  getJourneyScenePalette,
  normalizeJourneySceneOptions,
} from './journeySceneRenderer';
import type { JourneySceneVariant } from '../catalog';

describe('journey scene renderer contract', () => {
  it('maps every story variant to a complete visual palette', () => {
    const variants: readonly JourneySceneVariant[] = [
      'wonder',
      'courage',
      'curiosity',
      'celebration',
      'possibility',
    ];

    expect(variants.map((variant) => getJourneyScenePalette(variant))).toEqual([
      { ribbon: '#f59a57', node: '#f3c84b', glow: '#fff8ec' },
      { ribbon: '#64cdb1', node: '#f7688e', glow: '#fff8ec' },
      { ribbon: '#69b8e8', node: '#8174d8', glow: '#fff8ec' },
      { ribbon: '#f7688e', node: '#f3c84b', glow: '#fff8ec' },
      { ribbon: '#8174d8', node: '#69b8e8', glow: '#fff8ec' },
    ]);
  });

  it('clamps live controls to the bounded renderer contract', () => {
    expect(
      normalizeJourneySceneOptions({
        variant: 'possibility',
        speed: 9,
        density: -2,
        orbitScale: 9,
        interactive: true,
      }),
    ).toEqual({
      variant: 'possibility',
      speed: 2,
      density: 0.5,
      orbitScale: 1.4,
      interactive: true,
    });
  });

  it('creates deterministic particle positions for stable renders and tests', () => {
    const first = createJourneyParticlePositions(4, 7);
    const second = createJourneyParticlePositions(4, 7);

    expect(first).toEqual(second);
    expect(createJourneyParticlePositions(4, 8)).not.toEqual(first);
    expect(first).toHaveLength(12);
    expect(first.every((value) => Number.isFinite(value))).toBe(true);
  });

  it('owns the WebGL lifecycle behind a GPU-free renderer contract', () => {
    fakeRendererConstructor.mockClear();
    fakeRenderer.setPixelRatio.mockClear();
    fakeRenderer.setClearColor.mockClear();
    fakeRenderer.setSize.mockClear();
    fakeRenderer.render.mockClear();
    fakeRenderer.dispose.mockClear();

    const scene = createJourneySceneRenderer({} as HTMLCanvasElement, () => ({
      variant: 'wonder',
      speed: 0.8,
      density: 1,
      orbitScale: 1.2,
      interactive: true,
    }));

    expect(fakeRendererConstructor).toHaveBeenCalledWith(
      expect.objectContaining({
        alpha: true,
        antialias: true,
        powerPreference: 'low-power',
      }),
    );
    scene.resize(640, 360);
    scene.setPointer(0.4, -0.2);
    scene.render(1000);
    scene.dispose();
    scene.dispose();

    expect(fakeRenderer.setPixelRatio).toHaveBeenCalledWith(1);
    expect(fakeRenderer.setSize).toHaveBeenCalledWith(640, 360, false);
    expect(fakeRenderer.render).toHaveBeenCalledTimes(1);
    expect(fakeRenderer.dispose).toHaveBeenCalledTimes(1);
  });
});
