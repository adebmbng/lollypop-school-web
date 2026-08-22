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

async function enterViewport() {
  await act(async () => {
    TestIntersectionObserver.latest?.trigger(true);
    await vi.advanceTimersByTimeAsync(100);
  });
}

describe('JourneyThreeScene', () => {
  it('keeps a labeled static host when reduced motion disables the enhancement', async () => {
    shouldUseJourneySceneMock.mockReturnValue(false);

    render(<JourneyThreeScene label="A live journey scene" />);

    const host = screen.getByTestId('journey-three-scene');
    expect(host).toHaveAttribute('data-journey-scene-state', 'fallback');
    expect(host).toHaveAccessibleName('A live journey scene');
    expect(host.querySelector('canvas')).not.toBeInTheDocument();
    expect(createRendererMock).not.toHaveBeenCalled();
  });

  it('keeps a labeled static host when the low-power gate disables the enhancement', () => {
    shouldUseJourneySceneMock.mockReturnValue(false);

    render(<JourneyThreeScene label="A low-power static scene" />);

    expect(screen.getByTestId('journey-three-scene')).toHaveAttribute(
      'data-journey-scene-state',
      'fallback',
    );
    expect(createRendererMock).not.toHaveBeenCalled();
  });

  it('reactivates after reduced motion is disabled while the host remains visible', async () => {
    let onMotionChange: ((event: MediaQueryListEvent) => void) | undefined;
    const mediaQuery = {
      matches: true,
      media: '(prefers-reduced-motion: reduce)',
      onchange: null,
      addEventListener: (_type: string, listener: (event: MediaQueryListEvent) => void) => {
        onMotionChange = listener;
      },
      removeEventListener: vi.fn(),
      addListener: vi.fn(),
      removeListener: vi.fn(),
      dispatchEvent: vi.fn(() => false),
    };
    vi.stubGlobal('matchMedia', () => mediaQuery);
    shouldUseJourneySceneMock.mockReturnValue(false);
    render(<JourneyThreeScene label="Reactivating scene" />);

    act(() => {
      TestIntersectionObserver.latest?.trigger(true);
    });
    expect(createRendererMock).not.toHaveBeenCalled();

    shouldUseJourneySceneMock.mockReturnValue(true);
    act(() => {
      onMotionChange?.({ matches: false } as MediaQueryListEvent);
    });
    await act(async () => {
      await vi.advanceTimersByTimeAsync(100);
    });

    expect(createRendererMock).toHaveBeenCalledTimes(1);
    expect(screen.getByTestId('journey-three-scene')).toHaveAttribute(
      'data-journey-scene-state',
      'ready',
    );
  });

  it('creates the renderer only after the host intersects the viewport', async () => {
    render(<JourneyThreeScene label="Interactive chapter preview" />);

    expect(createRendererMock).not.toHaveBeenCalled();
    expect(TestIntersectionObserver.latest).not.toBeNull();
    expect(screen.getByTestId('journey-three-scene').querySelector('canvas')).toBeNull();

    await enterViewport();

    expect(createRendererMock).toHaveBeenCalledTimes(1);
    expect(screen.getByTestId('journey-three-scene')).toHaveAttribute(
      'data-journey-scene-state',
      'ready',
    );
    expect(screen.getByTestId('journey-three-scene').querySelector('canvas')).toBeInTheDocument();
  });

  it('exposes an explicit fill layout for layered hero and Studio previews', () => {
    render(<JourneyThreeScene label="Full-bleed preview" layout="fill" />);

    expect(screen.getByTestId('journey-three-scene')).toHaveStyle({
      inset: '0px',
      minHeight: '0px',
      position: 'absolute',
    });
  });

  it('resumes the existing renderer when the host re-enters the viewport', async () => {
    render(<JourneyThreeScene label="Resumable preview" />);

    await enterViewport();
    expect(createRendererMock).toHaveBeenCalledTimes(1);

    act(() => {
      TestIntersectionObserver.latest?.trigger(false);
      TestIntersectionObserver.latest?.trigger(true);
    });

    expect(window.requestAnimationFrame).toHaveBeenCalledTimes(2);
  });

  it('resizes and forwards pointer input without blocking the page', async () => {
    const renderer = createFakeRenderer();
    createRendererMock.mockReturnValue(renderer);
    render(<JourneyThreeScene label="Interactive preview" />);

    await enterViewport();

    const host = screen.getByTestId('journey-three-scene');
    Object.defineProperty(host, 'getBoundingClientRect', {
      configurable: true,
      value: () => ({
        bottom: 100,
        height: 100,
        left: 0,
        right: 100,
        top: 0,
        width: 100,
        x: 0,
        y: 0,
        toJSON: () => undefined,
      }),
    });

    act(() => {
      TestResizeObserver.latest?.trigger();
      const event = new Event('pointermove');
      Object.defineProperties(event, {
        clientX: { value: 50 },
        clientY: { value: 50 },
      });
      window.dispatchEvent(event);
    });

    expect(renderer.resize).toHaveBeenCalledTimes(2);
    expect(renderer.setPointer).toHaveBeenCalledWith(0, 0);
  });

  it('disposes and removes the canvas when reduced motion becomes active', async () => {
    let onMotionChange: ((event: MediaQueryListEvent) => void) | undefined;
    const mediaQuery = {
      matches: false,
      media: '(prefers-reduced-motion: reduce)',
      onchange: null,
      addEventListener: (_type: string, listener: (event: MediaQueryListEvent) => void) => {
        onMotionChange = listener;
      },
      removeEventListener: vi.fn(),
      addListener: vi.fn(),
      removeListener: vi.fn(),
      dispatchEvent: vi.fn(() => false),
    };
    vi.stubGlobal('matchMedia', () => mediaQuery);
    const renderer = createFakeRenderer();
    createRendererMock.mockReturnValue(renderer);
    render(<JourneyThreeScene label="Motion-aware preview" />);

    await enterViewport();
    expect(screen.getByTestId('journey-three-scene')).toHaveAttribute(
      'data-journey-scene-state',
      'ready',
    );

    shouldUseJourneySceneMock.mockReturnValue(false);
    act(() => {
      onMotionChange?.({ matches: true } as MediaQueryListEvent);
    });

    expect(renderer.dispose).toHaveBeenCalledTimes(1);
    expect(screen.getByTestId('journey-three-scene')).toHaveAttribute(
      'data-journey-scene-state',
      'fallback',
    );
    expect(screen.getByTestId('journey-three-scene').querySelector('canvas')).toBeNull();
  });

  it('disposes a partially created renderer when resize fails', async () => {
    const renderer = createFakeRenderer();
    renderer.resize.mockImplementation(() => {
      throw new Error('resize failed');
    });
    createRendererMock.mockReturnValue(renderer);
    render(<JourneyThreeScene label="Error-safe preview" />);

    await enterViewport();

    expect(renderer.dispose).toHaveBeenCalledTimes(1);
    expect(screen.getByTestId('journey-three-scene')).toHaveAttribute(
      'data-journey-scene-state',
      'error',
    );
    expect(screen.getByTestId('journey-three-scene').querySelector('canvas')).toBeNull();
  });

  it('disposes the renderer when a mounted resize fails', async () => {
    const renderer = createFakeRenderer();
    createRendererMock.mockReturnValue(renderer);
    render(<JourneyThreeScene label="Mounted resize error preview" />);

    await enterViewport();
    renderer.resize.mockImplementation(() => {
      throw new Error('mounted resize failed');
    });

    act(() => {
      TestResizeObserver.latest?.trigger();
    });

    expect(renderer.dispose).toHaveBeenCalledTimes(1);
    expect(screen.getByTestId('journey-three-scene')).toHaveAttribute(
      'data-journey-scene-state',
      'error',
    );
  });

  it('disposes the renderer when a render frame fails', async () => {
    const renderer = createFakeRenderer();
    let frameCallback: FrameRequestCallback | undefined;
    renderer.render.mockImplementation(() => {
      throw new Error('render failed');
    });
    createRendererMock.mockReturnValue(renderer);
    vi.stubGlobal(
      'requestAnimationFrame',
      vi.fn((callback: FrameRequestCallback) => {
        frameCallback = callback;
        return 1;
      }),
    );
    render(<JourneyThreeScene label="Render error preview" />);

    await enterViewport();
    act(() => {
      frameCallback?.(16);
    });

    expect(renderer.dispose).toHaveBeenCalledTimes(1);
    expect(screen.getByTestId('journey-three-scene')).toHaveAttribute(
      'data-journey-scene-state',
      'error',
    );
  });

  it('cancels pending renderer work when the document becomes hidden', async () => {
    const originalHidden = document.hidden;
    Object.defineProperty(document, 'hidden', { configurable: true, value: false });
    const view = render(<JourneyThreeScene label="Hidden tab preview" />);

    act(() => {
      TestIntersectionObserver.latest?.trigger(true);
      Object.defineProperty(document, 'hidden', { configurable: true, value: true });
      document.dispatchEvent(new Event('visibilitychange'));
    });
    await act(async () => {
      await vi.advanceTimersByTimeAsync(100);
    });

    expect(createRendererMock).not.toHaveBeenCalled();
    expect(screen.getByTestId('journey-three-scene').querySelector('canvas')).toBeNull();
    view.unmount();
    Object.defineProperty(document, 'hidden', { configurable: true, value: originalHidden });
  });

  it('disposes the renderer when the host unmounts', async () => {
    const renderer = createFakeRenderer();
    createRendererMock.mockReturnValue(renderer);
    const view = render(<JourneyThreeScene label="Disposable preview" />);

    await enterViewport();
    expect(createRendererMock).toHaveBeenCalledTimes(1);

    view.unmount();

    expect(renderer.dispose).toHaveBeenCalledTimes(1);
  });
});
