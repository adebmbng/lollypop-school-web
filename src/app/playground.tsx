import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/primitives/Button';
import { EmptyState } from '@/components/primitives/EmptyState';
import { ErrorState } from '@/components/primitives/ErrorState';
import { FormField } from '@/components/primitives/FormField';
import { Skeleton } from '@/components/primitives/Skeleton';
import { TextLink } from '@/components/primitives/TextLink';
import { Dialog } from '@/components/feedback/Dialog';
import { UpdateBanner } from '@/components/feedback/UpdateBanner';
import { useToast } from '@/components/feedback/toast';
import styles from './playground.module.css';

function ToastDemo() {
  const { showToast } = useToast();
  return (
    <Button
      variant="secondary"
      onClick={() => showToast('Your place on the journey is saved.', { tone: 'success' })}
    >
      Show a toast
    </Button>
  );
}

/** Development-only component catalog. Never wired into production routes. */
export default function PlaygroundPage() {
  const [dialogOpen, setDialogOpen] = useState(false);

  return (
    <div className={styles.playground}>
      <h1>Component playground</h1>
      <p className="text-muted">A development-only catalog of the design system.</p>

      <section aria-labelledby="buttons">
        <h2 id="buttons">Buttons</h2>
        <div className={styles.row}>
          <Button>Primary</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="ghost">Ghost</Button>
          <Button size="sm">Small</Button>
          <Button size="lg">Large</Button>
          <Button loading={true}>Loading</Button>
          <Button asChild>
            <Link to="/">As a link</Link>
          </Button>
        </div>
      </section>

      <section aria-labelledby="links">
        <h2 id="links">Links</h2>
        <div className={styles.row}>
          <TextLink href="https://example.com" external={true}>
            External link
          </TextLink>
          <TextLink variant="accent" href="/schedule">
            Accent link
          </TextLink>
        </div>
      </section>

      <section aria-labelledby="forms">
        <h2 id="forms">Form field</h2>
        <FormField label="Guest name" hint="As shown on the invitation.">
          <input type="text" />
        </FormField>
        <FormField label="Meal choice" error="Please choose a meal.">
          <select>
            <option value="">Select…</option>
            <option value="veggie">Garden veggie</option>
            <option value="classic">Classic</option>
          </select>
        </FormField>
      </section>

      <section aria-labelledby="states">
        <h2 id="states">States</h2>
        <EmptyState
          title="Nothing here yet"
          description="Check back after the event details are published."
        />
        <ErrorState
          title="Could not load the schedule"
          description="Please try again in a moment."
          correlationId="playground-demo"
        />
        <div className={styles.skeletonRow}>
          <Skeleton width="40%" />
          <Skeleton height="1.25rem" width="70%" />
        </div>
      </section>

      <section aria-labelledby="banner">
        <h2 id="banner">Update banner</h2>
        <UpdateBanner title="Event update">
          The ceremony moves to the garden if it rains. Please reply by the RSVP deadline.
        </UpdateBanner>
      </section>

      <section aria-labelledby="feedback">
        <h2 id="feedback">Feedback</h2>
        <div className={styles.row}>
          <Button variant="secondary" onClick={() => setDialogOpen(true)}>
            Open dialog
          </Button>
          <ToastDemo />
        </div>
        <Dialog
          open={dialogOpen}
          onClose={() => setDialogOpen(false)}
          title="Confirm your details"
          description="You can update your answer later using the same invitation."
        >
          <Button onClick={() => setDialogOpen(false)}>I understand</Button>
        </Dialog>
      </section>
    </div>
  );
}
