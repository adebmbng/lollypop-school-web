import { render } from '@testing-library/react';
import { StrictMode } from 'react';
import type { ReactElement } from 'react';

export * from '@testing-library/react';
export { default as userEvent } from '@testing-library/user-event';

/**
 * Render a component inside the same providers the app uses at runtime.
 *
 * Router, Query, and form providers are added here as those features land so
 * that every test exercises real app wiring instead of a bare render.
 */
export function renderWithProviders(ui: ReactElement) {
  return render(<StrictMode>{ui}</StrictMode>);
}
