import type { ReactNode } from 'react';
import { ToastProvider } from '@/components/feedback/toast';

/**
 * Composes app-wide providers. Query and form providers join here as
 * server state and form features land, in dependency order.
 */
export function Providers({ children }: { children: ReactNode }) {
  return <ToastProvider>{children}</ToastProvider>;
}
