import { describe, expect, it } from 'vitest';
import {
  createJourneyParticlePositions,
  getJourneyScenePalette,
  normalizeJourneySceneOptions,
} from './journeySceneRenderer';

describe('journey scene renderer contract', () => {
  it('maps every story variant to a complete visual palette', () => {
    expect(getJourneyScenePalette('wonder')).toEqual({
      ribbon: '#f59a57',
      node: '#f3c84b',
      glow: '#fff8ec',
    });
    expect(getJourneyScenePalette('celebration')).toEqual({
      ribbon: '#f7688e',
      node: '#f3c84b',
      glow: '#fff8ec',
    });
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
    expect(first).toHaveLength(12);
    expect(first.every((value) => Number.isFinite(value))).toBe(true);
  });
});
