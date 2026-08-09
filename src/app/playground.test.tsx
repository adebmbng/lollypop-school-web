import { renderWithProviders, screen } from '@/test/render';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import PlaygroundPage from './playground';
import { Providers } from './providers';

function renderPlayground() {
  renderWithProviders(
    <MemoryRouter>
      <Providers>
        <PlaygroundPage />
      </Providers>
    </MemoryRouter>,
  );
}

describe('PlaygroundPage', () => {
  it('renders the design-system catalog', () => {
    renderPlayground();
    expect(screen.getByRole('heading', { name: 'Component playground' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Primary' })).toBeInTheDocument();
    expect(screen.getByLabelText('Guest name')).toBeInTheDocument();
  });

  it('opens the dialog demo', async () => {
    const user = userEvent.setup();
    renderPlayground();
    await user.click(screen.getByRole('button', { name: 'Open dialog' }));
    expect(screen.getByRole('dialog', { name: 'Confirm your details' })).toBeInTheDocument();
  });
});
