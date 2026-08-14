import { renderWithProviders, screen } from '@/test/render';
import { describe, expect, it } from 'vitest';
import {
  ActionGroup,
  GuestPageFrame,
  JourneyProgress,
  KeepsakeCard,
  StoryIntro,
  StoryState,
  TrustPanel,
} from './';

describe('guest story primitives', () => {
  it('keeps a themed page intro and keepsake content in normal document flow', () => {
    renderWithProviders(
      <GuestPageFrame theme="event" ariaLabelledBy="schedule-title">
        <StoryIntro
          eyebrow="Schedule"
          title={<span id="schedule-title">The day unfolds</span>}
          lead="A simple sequence of moments for the whole family."
        />
        <KeepsakeCard tone="cream">
          <p>Doors open at nine.</p>
        </KeepsakeCard>
      </GuestPageFrame>,
    );

    expect(screen.getByTestId('guest-page-frame')).toHaveAttribute('data-route-theme', 'event');
    expect(screen.getByRole('heading', { name: 'The day unfolds' })).toBeInTheDocument();
    expect(screen.getByText('A simple sequence of moments for the whole family.')).toBeVisible();
    expect(screen.getByText('Doors open at nine.')).toBeVisible();
  });

  it('exposes progress, trust, and actions with semantic labels', () => {
    renderWithProviders(
      <>
        <JourneyProgress
          ariaLabel="RSVP steps"
          steps={[
            { key: 'attending', label: 'Attending', status: 'complete' },
            { key: 'guests', label: 'Guests', status: 'current' },
            { key: 'details', label: 'Details', status: 'upcoming' },
          ]}
        />
        <TrustPanel title="A private invitation">
          <p>Your invitation is protected by a revocable token.</p>
          <a href="/privacy">Read the privacy promise</a>
        </TrustPanel>
        <ActionGroup ariaLabel="Invitation actions">
          <button type="button">Continue</button>
        </ActionGroup>
      </>,
    );

    expect(screen.getByRole('navigation', { name: 'RSVP steps' })).toBeInTheDocument();
    expect(screen.getByRole('list')).toHaveAccessibleName('RSVP steps');
    expect(screen.getByRole('listitem', { name: /Guests/i })).toHaveAttribute(
      'aria-current',
      'step',
    );
    expect(screen.getByRole('region', { name: 'A private invitation' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Read the privacy promise' })).toHaveAttribute(
      'href',
      '/privacy',
    );
    expect(screen.getByRole('navigation', { name: 'Invitation actions' })).toContainElement(
      screen.getByRole('button', { name: 'Continue' }),
    );
  });

  it('announces loading and failure states with the correct live-region role', () => {
    const { rerender } = renderWithProviders(
      <StoryState
        kind="loading"
        title="Loading invitation"
        description="Checking your private invitation."
      />,
    );

    expect(screen.getByRole('status', { name: 'Loading invitation' })).toHaveTextContent(
      'Checking your private invitation.',
    );

    rerender(
      <StoryState
        kind="error"
        title="Could not load invitation"
        description="Try again shortly."
      />,
    );
    expect(screen.getByRole('alert', { name: 'Could not load invitation' })).toHaveTextContent(
      'Try again shortly.',
    );
  });

  it('supports page-level headings for route recovery states', () => {
    renderWithProviders(
      <StoryState
        kind="invalid"
        title="This page needs a fresh link"
        description="No private details were opened."
        headingLevel="h1"
      />,
    );

    expect(
      screen.getByRole('heading', { level: 1, name: 'This page needs a fresh link' }),
    ).toBeInTheDocument();
  });
});
