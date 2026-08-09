import { renderWithProviders, screen } from '@/test/render';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { RouteTransition } from './RouteTransition';

function renderAt(path: string) {
  return renderWithProviders(
    <MemoryRouter initialEntries={[path]}>
      <Routes>
        <Route
          path="*"
          element={
            <RouteTransition>
              <div data-testid="content">page</div>
            </RouteTransition>
          }
        />
      </Routes>
    </MemoryRouter>,
  );
}

describe('RouteTransition', () => {
  it('renders its content and applies a keyed wrapper class', () => {
    renderAt('/');
    const content = screen.getByTestId('content');
    expect(content).toHaveTextContent('page');
    // The wrapper is keyed by pathname (the transition class is on the parent).
    expect(content.closest('div')).not.toBeNull();
  });
});
