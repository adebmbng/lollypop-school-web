import { eventFixture } from '@/content/fixtures/event';
import { renderWithProviders, screen } from '@/test/render';
import { describe, expect, it } from 'vitest';
import { EventEssentials } from './EventEssentials';

describe('EventEssentials', () => {
  it('shows the key logistics from the fixture', () => {
    renderWithProviders(<EventEssentials event={eventFixture} />);
    expect(screen.getByText('Friday, June 12, 2026')).toBeInTheDocument();
    expect(screen.getByText(/2:00 PM – 4:00 PM/)).toBeInTheDocument();
    expect(screen.getByText('Meadow Hill Community Hall')).toBeInTheDocument();
    expect(screen.getByText('Ms. Rivera, Head of Kindergarten')).toBeInTheDocument();
  });
});
