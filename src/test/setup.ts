import '@testing-library/jest-dom/vitest';

// jsdom does not implement window.scrollTo; navigation tests call it via the
// route-focus manager, so provide a no-op.
Object.defineProperty(window, 'scrollTo', {
  value: () => undefined,
  writable: true,
});
