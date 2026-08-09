import { renderWithProviders, screen } from '@/test/render';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { Dialog } from './Dialog';

function Fixture({ onClose }: { onClose: () => void }) {
  return (
    <Dialog open={true} title="Confirm" description="Really proceed?" onClose={onClose}>
      <button type="button">Action</button>
    </Dialog>
  );
}

describe('Dialog', () => {
  it('renders as an accessible modal', () => {
    renderWithProviders(<Fixture onClose={() => undefined} />);
    const dialog = screen.getByRole('dialog', { name: 'Confirm' });
    expect(dialog).toHaveAttribute('aria-modal', 'true');
    expect(screen.getByText('Really proceed?')).toBeInTheDocument();
  });

  it('closes on Escape', async () => {
    const user = userEvent.setup();
    const onClose = vi.fn();
    renderWithProviders(<Fixture onClose={onClose} />);
    await user.keyboard('{Escape}');
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('closes via the close button', async () => {
    const user = userEvent.setup();
    const onClose = vi.fn();
    renderWithProviders(<Fixture onClose={onClose} />);
    await user.click(screen.getByRole('button', { name: 'Close dialog' }));
    expect(onClose).toHaveBeenCalledTimes(1);
  });
});
