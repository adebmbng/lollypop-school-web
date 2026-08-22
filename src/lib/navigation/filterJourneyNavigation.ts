import type { JourneyNavItem } from '@/content/navigation';

export function filterJourneyNavigation(
  items: readonly JourneyNavItem[],
  query: string,
): readonly JourneyNavItem[] {
  const normalizedQuery = query.trim().toLocaleLowerCase();

  if (normalizedQuery.length === 0) {
    return items;
  }

  return items.filter((item) => {
    const haystacks = [item.label, item.description, ...item.keywords];

    return haystacks.some((value) => value.toLocaleLowerCase().includes(normalizedQuery));
  });
}
