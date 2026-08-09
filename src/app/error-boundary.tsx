import { Component } from 'react';
import type { ErrorInfo, ReactNode } from 'react';
import { Button } from '@/components/primitives/Button';
import { ErrorState } from '@/components/primitives/ErrorState';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  error: Error | null;
}

/** Root error boundary with a human recovery action. */
export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { error: null };

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { error };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    // Sanitized reporting hook — no tokens, names, or form values here.
    console.error('Uncaught application error', error, info);
  }

  render() {
    if (this.state.error) {
      return (
        <main id="main" style={{ padding: 'var(--space-8) var(--space-5)' }}>
          <ErrorState
            title="Something went wrong"
            description="The page hit an unexpected problem. Please reload to continue."
          >
            <Button onClick={() => window.location.reload()}>Reload page</Button>
          </ErrorState>
        </main>
      );
    }
    return this.props.children;
  }
}
