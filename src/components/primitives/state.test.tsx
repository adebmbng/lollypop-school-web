import { renderWithProviders, screen } from '@/test/render';
import { describe, expect, it } from 'vitest';
import { ErrorState } from './ErrorState';
import { FormField } from './FormField';

describe('ErrorState', () => {
  it('announces the error and shows a correlation id', () => {
    renderWithProviders(
      <ErrorState
        title="Could not load"
        description="Try again shortly."
        correlationId="abc-123"
      />,
    );
    expect(screen.getByRole('alert')).toHaveTextContent('Could not load');
    expect(screen.getByText('abc-123')).toBeInTheDocument();
  });
});

describe('FormField', () => {
  it('wires label, aria-invalid, and description to the control', () => {
    renderWithProviders(
      <FormField label="Guest name" error="Guest name is required">
        <input type="text" />
      </FormField>,
    );
    const input = screen.getByLabelText('Guest name');
    expect(input).toHaveAttribute('aria-invalid', 'true');
    expect(input).toHaveAccessibleDescription('Guest name is required');
  });
});
