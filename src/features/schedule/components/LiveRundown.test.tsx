import { rundownFixture } from '@/content/fixtures/rundown';
import { renderWithProviders, screen } from '@/test/render';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { LiveRundown } from './LiveRundown';

function renderRundown() {
  return renderWithProviders(
    <MemoryRouter>
      <LiveRundown items={rundownFixture} timezone="Asia/Jakarta" />
    </MemoryRouter>,
  );
}

describe('LiveRundown', () => {
  it('renders each item with its start time', () => {
    renderRundown();
    expect(screen.getByRole('list', { name: 'Event schedule' })).toBeInTheDocument();
    expect(screen.getByText('Graduation ceremony')).toBeInTheDocument();
    expect(screen.getByText('9:00 AM')).toBeInTheDocument();
    expect(screen.getAllByRole('listitem')).toHaveLength(6); // 5 items + action row
  });
});
