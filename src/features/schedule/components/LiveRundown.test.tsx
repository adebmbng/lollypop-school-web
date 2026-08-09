import { rundownFixture } from '@/content/fixtures/rundown';
import { renderWithProviders, screen } from '@/test/render';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { LiveRundown } from './LiveRundown';

function renderRundown() {
  return renderWithProviders(
    <MemoryRouter>
      <LiveRundown items={rundownFixture} timezone="America/New_York" />
    </MemoryRouter>,
  );
}

describe('LiveRundown', () => {
  it('renders each item with its start time', () => {
    renderRundown();
    expect(screen.getByText('Graduation ceremony')).toBeInTheDocument();
    expect(screen.getByText('2:00 PM')).toBeInTheDocument();
    expect(screen.getAllByRole('listitem')).toHaveLength(6); // 5 items + action row
  });
});
