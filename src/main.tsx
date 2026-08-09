import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@/styles/tokens.css';
import '@/styles/global.css';
import '@/styles/utilities.css';
import { ErrorBoundary } from './app/error-boundary';
import App from './app/App.tsx';

// Marks the document as scripted so progressive enhancements (e.g. scroll
// reveals) only hide content when JS is actually running.
document.documentElement.classList.add('js');

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ErrorBoundary>
      <App />
    </ErrorBoundary>
  </StrictMode>,
);
