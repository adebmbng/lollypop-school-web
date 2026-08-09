import { describe, expect, it } from 'vitest';
import { fixtureProfileRepository } from './repository';

describe('fixtureProfileRepository', () => {
  it('resolves a valid token to the fixture profile', async () => {
    const res = await fixtureProfileRepository.resolveProfile('Ab12_cdefGhij_klmn');
    expect(res.status).toBe('ok');
    if (res.status === 'ok') {
      expect(res.profile.displayName).toBe('Maya');
      expect(res.timeline.stages.length).toBeGreaterThan(0);
    }
  });

  it('rejects empty tokens', async () => {
    expect((await fixtureProfileRepository.resolveProfile('')).status).toBe('invalid');
  });

  it('surfaces revoked', async () => {
    expect((await fixtureProfileRepository.resolveProfile('revoked-token')).status).toBe('revoked');
  });
});
