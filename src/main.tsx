import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { registerSW } from 'virtual:pwa-register';
import '@/styles/tokens.css';
import '@/styles/global.css';
import '@/styles/utilities.css';
import { ErrorBoundary } from './app/error-boundary';
import App from './app/App.tsx';

// Marks the document as scripted so progressive enhancements (e.g. scroll
// reveals) only hide content when JS is actually running.
document.documentElement.classList.add('js');

// Register the service worker for offline reads of the public shell. No-ops
// where service workers are unavailable (and in non-browser test runs).
if (typeof navigator !== 'undefined' && 'serviceWorker' in navigator) {
  registerSW({ immediate: true });
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ErrorBoundary>
      <App />
    </ErrorBoundary>
  </StrictMode>,
);
