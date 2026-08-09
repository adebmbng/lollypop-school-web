import { Link } from 'react-router-dom';
import { Button } from '@/components/primitives/Button';

export function NotFoundPage() {
  return (
    <>
      <h1>This page has wandered off the path</h1>
      <p className="text-muted">
        The page you&apos;re looking for doesn&apos;t exist or has moved. Head back to the start of
        the journey.
      </p>
      <p style={{ marginBlockStart: 'var(--space-4)' }}>
        <Button asChild>
          <Link to="/">Back to the event</Link>
        </Button>
      </p>
    </>
  );
}
