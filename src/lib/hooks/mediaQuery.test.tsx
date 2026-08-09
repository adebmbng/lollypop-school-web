import { act, renderHook } from '@/test/render';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { prefersReducedMotion } from '../motion/prefersReducedMotion';
import { useMediaQuery } from './useMediaQuery';
import { usePrefersReducedMotion } from './usePrefersReducedMotion';

type ChangeListener = (event: MediaQueryListEvent) => void;

function installMatchMedia(initialMatches: boolean) {
  const listeners = new Set<ChangeListener>();
  const mql = {
    get matches() {
      return initialMatches;
    },
    media: '',
    onchange: null,
    addEventListener: (_type: string, listener: ChangeListener) => {
      listeners.add(listener);
    },
    removeEventListener: (_type: string, listener: ChangeListener) => {
      listeners.delete(listener);
    },
  };
  const matchMediaMock = vi.fn(
    (query: string) => ({ ...mql, media: query }) as unknown as MediaQueryList,
  );
  vi.stubGlobal('matchMedia', matchMediaMock);
  return {
    emit(matches: boolean) {
      listeners.forEach((listener) => listener({ matches } as MediaQueryListEvent));
    },
  };
}

afterEach(() => {
  vi.unstubAllGlobals();
});

describe('useMediaQuery', () => {
  it('returns the initial match and updates on change', () => {
    const { emit } = installMatchMedia(false);
    const { result } = renderHook(() => useMediaQuery('(min-width: 800px)'));
    expect(result.current).toBe(false);

    act(() => emit(true));
    expect(result.current).toBe(true);
  });
});

describe('usePrefersReducedMotion', () => {
  it('reports true when reduced motion is requested', () => {
    installMatchMedia(true);
    const { result } = renderHook(() => usePrefersReducedMotion());
    expect(result.current).toBe(true);
  });
});

describe('prefersReducedMotion', () => {
  it('delegates to matchMedia when available', () => {
    installMatchMedia(true);
    expect(prefersReducedMotion()).toBe(true);
  });
});
