import { useState } from 'react';
import { renderWithProviders, screen } from '@/test/render';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { JourneyCommandDialog } from './JourneyCommandDialog';

function DialogHarness({
  open = true,
  onClose = () => undefined,
  onNavigate = () => undefined,
}: {
  open?: boolean;
  onClose?: () => void;
  onNavigate?: (item: { to: string }) => void;
}) {
  const [query, setQuery] = useState('');

  return (
    <JourneyCommandDialog
      open={open}
      query={query}
      onQueryChange={setQuery}
      onClose={onClose}
      onNavigate={onNavigate}
    />
  );
}

describe('JourneyCommandDialog', () => {
  it('stays absent when closed and exposes a labelled search dialog when opened', () => {
    const { rerender } = renderWithProviders(
      <JourneyCommandDialog
        open={false}
        query=""
        onQueryChange={() => undefined}
        onClose={() => undefined}
        onNavigate={() => undefined}
      />,
    );

    expect(screen.queryByRole('dialog', { name: /explore the journey/i })).not.toBeInTheDocument();

    rerender(
      <JourneyCommandDialog
        open={true}
        query=""
        onQueryChange={() => undefined}
        onClose={() => undefined}
        onNavigate={() => undefined}
      />,
    );

    expect(screen.getByRole('dialog', { name: /explore the journey/i })).toBeInTheDocument();
    expect(screen.getByRole('textbox', { name: /search the journey/i })).toBeInTheDocument();
  });

  it('filters to the Venue result and activates it with Enter', async () => {
    const user = userEvent.setup();
    const onNavigate = vi.fn();

    renderWithProviders(<DialogHarness onNavigate={onNavigate} />);

    await user.type(screen.getByRole('textbox', { name: /search the journey/i }), 'venue');

    expect(screen.getByRole('option', { name: /venue/i })).toBeInTheDocument();
    expect(screen.queryByRole('option', { name: /schedule/i })).not.toBeInTheDocument();

    await user.keyboard('{Enter}');

    expect(onNavigate).toHaveBeenCalledWith(
      expect.objectContaining({
        to: '/venue',
      }),
    );
  });

  it('shows a no-results state with a clear action for unknown queries', async () => {
    const user = userEvent.setup();

    renderWithProviders(<DialogHarness />);

    const input = screen.getByRole('textbox', { name: /search the journey/i });
    await user.type(input, 'unknown stop');

    expect(screen.getByText(/no journey stops match/i)).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /clear search/i }));

    expect(input).toHaveValue('');
    expect(screen.queryByText(/no journey stops match/i)).not.toBeInTheDocument();
  });
});
