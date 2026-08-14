import { describe, expect, it } from 'vitest';
import { profileTimelineFixture } from '@/content/fixtures/profile';
import { uniqueTimelineStages } from './timeline';

describe('uniqueTimelineStages', () => {
  it('removes exact repeated rows while preserving the approved order', () => {
    const repeated = [...profileTimelineFixture.stages, ...profileTimelineFixture.stages];

    expect(uniqueTimelineStages(repeated)).toEqual(profileTimelineFixture.stages);
  });
});
