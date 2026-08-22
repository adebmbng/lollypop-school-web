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
import styles from './GuestPageFrame.module.css';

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
    expect(screen.queryByText('EVENT / 01')).not.toBeInTheDocument();
    expect(screen.queryByText('Next step')).not.toBeInTheDocument();
  });

  it('renders optional route metadata and a next-step handoff before and after the page content', () => {
    renderWithProviders(
      <GuestPageFrame
        theme="event"
        ariaLabelledBy="schedule-title"
        routeCode="EVENT / 01"
        routeLabel="Schedule"
        nextStep={<a href="/venue">Continue to venue details</a>}
      >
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

    const frame = screen.getByTestId('guest-page-frame');
    const metadata = frame.querySelector(`.${styles.routeMeta}`);
    const nextStep = frame.querySelector(`.${styles.nextStep}`);
    const heading = screen.getByRole('heading', { name: 'The day unfolds' });
    const handoffLink = screen.getByRole('link', { name: 'Continue to venue details' });

    expect(metadata).not.toBeNull();
    expect(nextStep).not.toBeNull();
    if (!metadata || !nextStep) {
      throw new Error('Expected route metadata and next step containers to render.');
    }

    expect(metadata).toHaveTextContent('EVENT / 01');
    expect(metadata).toHaveTextContent('Schedule');
    expect(nextStep).toContainElement(handoffLink);
    expect(metadata.compareDocumentPosition(heading) & Node.DOCUMENT_POSITION_FOLLOWING).toBe(
      Node.DOCUMENT_POSITION_FOLLOWING,
    );
    expect(heading.compareDocumentPosition(nextStep) & Node.DOCUMENT_POSITION_FOLLOWING).toBe(
      Node.DOCUMENT_POSITION_FOLLOWING,
    );
  });

  it('renders partial route metadata without inventing a separator', () => {
    const { rerender } = renderWithProviders(
      <GuestPageFrame theme="event" routeCode="EVENT / 01">
        <p>Schedule content</p>
      </GuestPageFrame>,
    );

    let frame = screen.getByTestId('guest-page-frame');
    expect(frame.querySelector(`.${styles.routeMeta}`)).toHaveTextContent('EVENT / 01');
    expect(frame.querySelector(`.${styles.routeLabel}`)).toBeNull();
    expect(frame.querySelector(`.${styles.routeRule}`)).toBeNull();

    rerender(
      <GuestPageFrame theme="event" routeLabel="Schedule">
        <p>Schedule content</p>
      </GuestPageFrame>,
    );

    frame = screen.getByTestId('guest-page-frame');
    expect(frame.querySelector(`.${styles.routeMeta}`)).toHaveTextContent('Schedule');
    expect(frame.querySelector(`.${styles.routeCode}`)).toBeNull();
    expect(frame.querySelector(`.${styles.routeRule}`)).toBeNull();

    rerender(
      <GuestPageFrame theme="event">
        <p>Schedule content</p>
      </GuestPageFrame>,
    );

    frame = screen.getByTestId('guest-page-frame');
    expect(frame.querySelector(`.${styles.routeMeta}`)).toBeNull();
    expect(screen.queryByText('Next step')).not.toBeInTheDocument();
  });

  it('marks the frame with a static motion hook for reduced-motion styling', () => {
    renderWithProviders(
      <GuestPageFrame theme="trust">
        <p>Accessible content</p>
      </GuestPageFrame>,
    );

    const frame = screen.getByTestId('guest-page-frame');
    expect(frame).toHaveClass(styles.frame);
    expect(frame).toHaveAttribute('data-motion-mode', 'static');
    expect(frame.querySelector(`.${styles.content}`)).not.toBeNull();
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
