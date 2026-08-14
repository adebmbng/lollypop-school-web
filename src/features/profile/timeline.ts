import type { ProfileTimeline } from './schema';

/**
 * Keeps a repeated seed/import from turning into repeated guest-facing
 * chapters while preserving the server's original order and content.
 */
export function uniqueTimelineStages(stages: ProfileTimeline['stages']): ProfileTimeline['stages'] {
  const seen = new Set<string>();
  return stages.filter((stage) => {
    const key = `${stage.label}\u0000${stage.summary}`;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}
