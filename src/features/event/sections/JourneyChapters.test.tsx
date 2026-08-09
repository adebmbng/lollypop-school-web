import { renderWithProviders, screen } from '@/test/render';
import { describe, expect, it } from 'vitest';
import { JourneyChapters } from './JourneyChapters';

describe('JourneyChapters', () => {
  it('renders the heading and all five chapters', () => {
    renderWithProviders(<JourneyChapters />);
    expect(screen.getByRole('heading', { name: 'Five chapters, one path' })).toBeInTheDocument();
    expect(screen.getAllByRole('heading', { level: 3 })).toHaveLength(5);
    expect(screen.getByText('A tiny beginning')).toBeInTheDocument();
    expect(screen.getByText('First steps')).toBeInTheDocument();
    expect(screen.getByText('The dream ahead')).toBeInTheDocument();
  });

  it('prefers AVIF, then WebP, then PNG for every art direction', () => {
    const { container } = renderWithProviders(<JourneyChapters />);
    const pictures = [...container.querySelectorAll('picture')];

    expect(pictures).toHaveLength(5);
    expect([...pictures[0].querySelectorAll('source')].map((source) => source.type)).toEqual([
      'image/avif',
      'image/webp',
    ]);
    expect([...pictures[4].querySelectorAll('source')].map((source) => source.type)).toEqual([
      'image/avif',
      'image/webp',
      'image/avif',
      'image/webp',
    ]);
    expect(pictures[4].querySelector('img')?.getAttribute('src')).toBe(
      '/generated/chapter-05-dreams-mobile.png',
    );
  });
});
