import { act, renderHook } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { usePauseOnHidden } from './pauseOnHidden';

function setHidden(value: boolean) {
  Object.defineProperty(document, 'hidden', {
    configurable: true,
    get: () => value,
  });
}

describe('usePauseOnHidden', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
    setHidden(false);
  });

  it('sets data-paused when the document is hidden and clears it when visible', () => {
    const el = document.createElement('div');
    const ref = { current: el };
    renderHook(() => usePauseOnHidden(ref, true));

    setHidden(true);
    act(() => {
      document.dispatchEvent(new Event('visibilitychange'));
    });
    expect(el.dataset.paused).toBe('true');

    setHidden(false);
    act(() => {
      document.dispatchEvent(new Event('visibilitychange'));
    });
    expect(el.dataset.paused).toBeUndefined();
  });

  it('does nothing when disabled', () => {
    const el = document.createElement('div');
    const ref = { current: el };
    renderHook(() => usePauseOnHidden(ref, false));
    setHidden(true);
    act(() => {
      document.dispatchEvent(new Event('visibilitychange'));
    });
    expect(el.dataset.paused).toBeUndefined();
  });
});
