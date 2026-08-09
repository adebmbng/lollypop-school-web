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
});
