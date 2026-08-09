import type { RundownItem } from './schema';

export type RundownItemStatus = 'upcoming' | 'current' | 'completed';

/** Classify a rundown item against a fixed instant (deterministic for tests). */
export function classifyRundownItem(item: RundownItem, now: Date): RundownItemStatus {
  const start = new Date(item.startsAt).getTime();
  const end = new Date(item.endsAt).getTime();
  const t = now.getTime();
  if (t < start) return 'upcoming';
  if (t < end) return 'current';
  return 'completed';
}

/** Roundown items sorted by start time. */
export function sortedRundown(items: RundownItem[]): RundownItem[] {
  return [...items].sort((a, b) => new Date(a.startsAt).getTime() - new Date(b.startsAt).getTime());
}

export interface RundownClock {
  items: RundownItem[];
  now: Date;
}

/** The single item currently in progress, if any. */
export function currentItem({ items, now }: RundownClock): RundownItem | null {
  return sortedRundown(items).find((item) => classifyRundownItem(item, now) === 'current') ?? null;
}

/** The first item still to come, if any. */
export function nextItem({ items, now }: RundownClock): RundownItem | null {
  return sortedRundown(items).find((item) => classifyRundownItem(item, now) === 'upcoming') ?? null;
}
