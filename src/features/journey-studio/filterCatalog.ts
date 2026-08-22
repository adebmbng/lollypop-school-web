import type { JourneyStudioCategory, JourneyStudioItem } from './catalog';

export type JourneyStudioCategoryFilter = JourneyStudioCategory | 'all';

export function filterJourneyStudioItems(
  items: readonly JourneyStudioItem[],
  query: string,
  category: JourneyStudioCategoryFilter | null | undefined = 'all',
): readonly JourneyStudioItem[] {
  const normalizedQuery = query.trim().toLocaleLowerCase();

  return items.filter((item) => {
    const matchesCategory =
      category === undefined || category === null || category === 'all' || item.category === category;

    if (!matchesCategory) return false;
    if (normalizedQuery.length === 0) return true;

    return [item.label, item.description, ...item.keywords].some((value) =>
      value.toLocaleLowerCase().includes(normalizedQuery),
    );
  });
}
