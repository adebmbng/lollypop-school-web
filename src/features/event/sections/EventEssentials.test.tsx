import { eventFixture } from '@/content/fixtures/event';
import { renderWithProviders, screen } from '@/test/render';
import { describe, expect, it } from 'vitest';
import { EventEssentials } from './EventEssentials';

describe('EventEssentials', () => {
  it('shows the key logistics from the fixture', () => {
    renderWithProviders(<EventEssentials event={eventFixture} />);
    expect(screen.getByText('Jumat, 12 Juni 2026')).toBeInTheDocument();
    expect(screen.getByText(/9.00 – 11.00/)).toBeInTheDocument();
    expect(screen.getByText('Rumah Tumbuh Aula (fictional)')).toBeInTheDocument();
    expect(screen.getByText('Ibu Ratna, Kepala TK (fictional)')).toBeInTheDocument();
  });
});
