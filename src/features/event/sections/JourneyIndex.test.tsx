import { renderWithProviders, screen } from '@/test/render';
import { describe, expect, it } from 'vitest';
import { JourneyIndex } from './JourneyIndex';

describe('JourneyIndex', () => {
  it('renders an accessible link for every journey chapter', () => {
    renderWithProviders(<JourneyIndex />);
    const navigation = screen.getByRole('navigation', { name: 'Journey chapters' });

    expect(navigation).toBeInTheDocument();
    expect(screen.getAllByRole('link')).toHaveLength(5);
    expect(screen.getByRole('link', { name: /Wonder.*A tiny beginning/i })).toHaveAttribute(
      'href',
      '#chapter-wonder',
    );
    expect(screen.getByRole('link', { name: /Possibility.*The dream ahead/i })).toHaveAttribute(
      'href',
      '#chapter-possibility',
    );
    expect(navigation.querySelectorAll('[data-journey-connector="true"]')).toHaveLength(4);
  });
});
