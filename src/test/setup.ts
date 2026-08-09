import '@testing-library/jest-dom/vitest';

// jsdom does not implement window.scrollTo; navigation tests call it via the
// route-focus manager, so provide a no-op.
Object.defineProperty(window, 'scrollTo', {
  value: () => undefined,
  writable: true,
});

// jsdom has no matchMedia. Provide a default that reflects a desktop
// viewport so responsive components render their desktop state in tests.
Object.defineProperty(window, 'matchMedia', {
  writable: true,
  value: (query: string) => ({
    matches: query.includes('min-width: 640px'),
    media: query,
    onchange: null,
    addEventListener: () => undefined,
    removeEventListener: () => undefined,
    addListener: () => undefined,
    removeListener: () => undefined,
    dispatchEvent: () => false,
  }),
});
