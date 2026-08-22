import { act, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { JourneyThreeScene } from './JourneyThreeScene';

const { shouldUseJourneySceneMock, createRendererMock } = vi.hoisted(() => ({
  shouldUseJourneySceneMock: vi.fn(),
  createRendererMock: vi.fn(),
}));

vi.mock('@/lib/three/capabilities', () => ({
  shouldUseJourneyScene: shouldUseJourneySceneMock,
}));

vi.mock('./journeySceneRenderer', () => ({
  createJourneySceneRenderer: createRendererMock,
}));

class TestIntersectionObserver {
  static latest: TestIntersectionObserver | null = null;
  private readonly callback: IntersectionObserverCallback;

  constructor(callback: IntersectionObserverCallback) {
    this.callback = callback;
    TestIntersectionObserver.latest = this;
  }

  observe() {}

  disconnect() {}

  trigger(isIntersecting: boolean) {
    this.callback(
      [{ isIntersecting } as IntersectionObserverEntry],
      this as unknown as IntersectionObserver,
    );
  }
}

class TestResizeObserver {
  static latest: TestResizeObserver | null = null;
  private readonly callback: ResizeObserverCallback;

  constructor(callback: ResizeObserverCallback) {
    this.callback = callback;
    TestResizeObserver.latest = this;
  }

  observe() {}

  disconnect() {}

  trigger() {
    this.callback([], this as unknown as ResizeObserver);
  }
}

function createFakeRenderer() {
  return {
    resize: vi.fn(),
    render: vi.fn(),
    setPointer: vi.fn(),
    dispose: vi.fn(),
  };
}

beforeEach(() => {
  vi.useFakeTimers();
  shouldUseJourneySceneMock.mockClear();
  createRendererMock.mockClear();
  shouldUseJourneySceneMock.mockReturnValue(true);
  createRendererMock.mockReturnValue(createFakeRenderer());
  vi.stubGlobal('IntersectionObserver', TestIntersectionObserver);
  vi.stubGlobal('ResizeObserver', TestResizeObserver);
  vi.stubGlobal('requestAnimationFrame', vi.fn(() => 1));
  vi.stubGlobal('cancelAnimationFrame', vi.fn());
});

afterEach(() => {
  vi.useRealTimers();
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
  TestIntersectionObserver.latest = null;
  TestResizeObserver.latest = null;
});

describe('JourneyThreeScene', () => {
  it('keeps a labeled static host when the capability gate disables WebGL', async () => {
    shouldUseJourneySceneMock.mockReturnValue(false);

    render(<JourneyThreeScene label="A live journey scene" />);

    const host = screen.getByTestId('journey-three-scene');
    expect(host).toHaveAttribute('data-journey-scene-state', 'fallback');
    expect(host).toHaveAccessibleName('A live journey scene');
    expect(createRendererMock).not.toHaveBeenCalled();
  });

  it('creates the renderer only after the host intersects the viewport', async () => {
    render(<JourneyThreeScene label="Interactive chapter preview" />);

    expect(createRendererMock).not.toHaveBeenCalled();
    expect(TestIntersectionObserver.latest).not.toBeNull();

    act(() => {
      TestIntersectionObserver.latest?.trigger(true);
      vi.advanceTimersByTime(100);
    });

    expect(createRendererMock).toHaveBeenCalledTimes(1);
    expect(screen.getByTestId('journey-three-scene')).toHaveAttribute(
      'data-journey-scene-state',
      'ready',
    );
  });

  it('disposes the renderer when the host unmounts', async () => {
    const renderer = createFakeRenderer();
    createRendererMock.mockReturnValue(renderer);
    const view = render(<JourneyThreeScene label="Disposable preview" />);

    act(() => {
      TestIntersectionObserver.latest?.trigger(true);
      vi.advanceTimersByTime(100);
    });
    expect(createRendererMock).toHaveBeenCalledTimes(1);

    view.unmount();

    expect(renderer.dispose).toHaveBeenCalledTimes(1);
  });
});
