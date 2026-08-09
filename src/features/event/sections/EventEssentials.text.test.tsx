import { eventSchema } from '@/features/event/schema';
import type { Event } from '@/features/event/schema';
import { eventFixture } from '@/content/fixtures/event';
import { renderWithProviders, screen } from '@/test/render';
import { describe, expect, it } from 'vitest';
import { EventEssentials } from './EventEssentials';

const LONG = 'A very long '.repeat(20) + 'translation string that must not break the layout.';

function makeLongEvent(): Event {
  return eventSchema.parse({
    ...eventFixture,
    venueAddress: LONG,
    contactChannel: `a-very-long-channel-${'x'.repeat(80)}@lollypop.example`,
    accessibilitySummary: LONG,
    dressGuidance: LONG,
    arrivalGuidance: LONG,
  });
}

describe('EventEssentials under long translations', () => {
  it('renders long strings without throwing and keeps key content', () => {
    const event = makeLongEvent();
    renderWithProviders(<EventEssentials event={event} />);
    // Long strings render without throwing (truncation is a CSS concern, not a data one).
    expect(screen.getAllByText(/translation string/).length).toBeGreaterThan(0);
    expect(screen.getByText('Date')).toBeInTheDocument();
    expect(screen.getByText('Contact')).toBeInTheDocument();
  });
});
