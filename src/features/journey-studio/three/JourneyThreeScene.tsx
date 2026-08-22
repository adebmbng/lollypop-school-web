import { useEffect, useRef, useState } from 'react';
import type { JourneySceneOptions, JourneySceneVariant } from '../catalog';
import { shouldUseJourneyScene } from '@/lib/three/capabilities';
import {
  createJourneySceneRenderer,
  type JourneySceneRenderer,
} from './journeySceneRenderer';
import styles from './JourneyThreeScene.module.css';

export interface JourneyThreeSceneProps {
  variant?: JourneySceneVariant;
  speed?: number;
  density?: number;
  orbitScale?: number;
  interactive?: boolean;
  layout?: 'flow' | 'fill';
  label: string;
  className?: string;
}

type JourneySceneState = 'pending' | 'ready' | 'fallback' | 'error';

const DEFAULT_SCENE_OPTIONS: JourneySceneOptions = {
  variant: 'wonder',
  speed: 0.8,
  density: 1,
  orbitScale: 1,
  interactive: true,
};

type IdleWindow = {
  requestIdleCallback?: (callback: () => void) => number;
  cancelIdleCallback?: (handle: number) => void;
};

type JourneyScenePropsOnly = Pick<
  JourneyThreeSceneProps,
  'variant' | 'speed' | 'density' | 'orbitScale' | 'interactive'
>;

function sceneOptionsFromProps(props: JourneyScenePropsOnly): JourneySceneOptions {
  return {
    variant: props.variant ?? DEFAULT_SCENE_OPTIONS.variant,
    speed: props.speed ?? DEFAULT_SCENE_OPTIONS.speed,
    density: props.density ?? DEFAULT_SCENE_OPTIONS.density,
    orbitScale: props.orbitScale ?? DEFAULT_SCENE_OPTIONS.orbitScale,
    interactive: props.interactive ?? DEFAULT_SCENE_OPTIONS.interactive,
  };
}

export function JourneyThreeScene({
  label,
  className,
  layout = 'flow',
  ...props
}: JourneyThreeSceneProps) {
  const hostRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rendererRef = useRef<JourneySceneRenderer | null>(null);
  const optionsRef = useRef<JourneySceneOptions>(sceneOptionsFromProps(props));
  const frameRef = useRef<number | null>(null);
  const [state, setState] = useState<JourneySceneState>('pending');
  const classNames = className ? `${styles.scene} ${className}` : styles.scene;
  const layoutStyle = layout === 'fill' ? { position: 'absolute' as const, inset: 0, minHeight: 0 } : undefined;

  optionsRef.current = sceneOptionsFromProps(props);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return undefined;

    let sceneEnabled = shouldUseJourneyScene();
    if (!sceneEnabled) {
      setState('fallback');
    }

    let disposed = false;
    let isVisible = false;
    let pageVisible = !document.hidden;
    let idleHandle: number | null = null;

    const browserWindow = window as unknown as IdleWindow;

    const stopFrame = () => {
      if (frameRef.current === null) return;
      window.cancelAnimationFrame(frameRef.current);
      frameRef.current = null;
    };

    const disposeRenderer = () => {
      stopFrame();
      const renderer = rendererRef.current;
      rendererRef.current = null;
      try {
        renderer?.dispose();
      } catch {
        // Disposal is best effort after a renderer failure.
      }
      canvasRef.current?.remove();
      canvasRef.current = null;
    };

    const handleRendererError = () => {
      disposeRenderer();
      setState('error');
    };

    const renderFrame = (now: number) => {
      frameRef.current = null;
      if (disposed || !sceneEnabled || !pageVisible || !isVisible) return;
      try {
        rendererRef.current?.render(now);
      } catch {
        handleRendererError();
        return;
      }
      frameRef.current = window.requestAnimationFrame(renderFrame);
    };

    const startFrame = () => {
      if (
        disposed ||
        !sceneEnabled ||
        !pageVisible ||
        !isVisible ||
        rendererRef.current === null ||
        frameRef.current !== null
      ) {
        return;
      }
      frameRef.current = window.requestAnimationFrame(renderFrame);
    };

    const resize = (): boolean => {
      try {
        const bounds = host.getBoundingClientRect();
        rendererRef.current?.resize(bounds.width, bounds.height);
        return true;
      } catch {
        handleRendererError();
        return false;
      }
    };

    const startRenderer = () => {
      idleHandle = null;
      if (disposed || !sceneEnabled || !pageVisible || !isVisible || rendererRef.current) return;

      const canvas = document.createElement('canvas');
      canvas.className = styles.canvas;
      canvas.setAttribute('aria-hidden', 'true');
      host.appendChild(canvas);
      canvasRef.current = canvas;

      let renderer: JourneySceneRenderer | null = null;
      try {
        renderer = createJourneySceneRenderer(canvas, () => optionsRef.current);
        rendererRef.current = renderer;
        if (!resize()) return;
        setState('ready');
        startFrame();
      } catch {
        if (renderer && rendererRef.current !== renderer) {
          renderer.dispose();
        }
        handleRendererError();
      }
    };

    const scheduleRenderer = () => {
      if (disposed || !sceneEnabled || !pageVisible || !isVisible) return;
      if (rendererRef.current) {
        startFrame();
        return;
      }
      if (idleHandle !== null) return;
      if (browserWindow.requestIdleCallback) {
        idleHandle = browserWindow.requestIdleCallback(startRenderer);
      } else {
        idleHandle = window.setTimeout(startRenderer, 80);
      }
    };

    const cancelScheduledRenderer = () => {
      if (idleHandle === null) return;
      if (browserWindow.cancelIdleCallback && browserWindow.requestIdleCallback) {
        browserWindow.cancelIdleCallback(idleHandle);
      } else {
        window.clearTimeout(idleHandle);
      }
      idleHandle = null;
    };

    const intersection =
      typeof IntersectionObserver === 'function'
        ? new IntersectionObserver(([entry]) => {
            isVisible = entry?.isIntersecting ?? false;
            if (isVisible) scheduleRenderer();
            else stopFrame();
          })
        : null;
    const resizeObserver =
      typeof ResizeObserver === 'function' ? new ResizeObserver(resize) : null;

    const handleVisibility = () => {
      pageVisible = !document.hidden;
      if (pageVisible) scheduleRenderer();
      else {
        cancelScheduledRenderer();
        stopFrame();
      }
    };

    const handlePointerMove = (event: PointerEvent) => {
      if (!optionsRef.current.interactive || !rendererRef.current) return;
      const bounds = host.getBoundingClientRect();
      if (
        event.clientX < bounds.left ||
        event.clientX > bounds.right ||
        event.clientY < bounds.top ||
        event.clientY > bounds.bottom
      ) {
        return;
      }
      const width = Math.max(1, bounds.width);
      const height = Math.max(1, bounds.height);
      rendererRef.current.setPointer(
        ((event.clientX - bounds.left) / width) * 2 - 1,
        ((event.clientY - bounds.top) / height) * 2 - 1,
      );
    };

    const handleMotionPreference = () => {
      sceneEnabled = shouldUseJourneyScene();
      if (!sceneEnabled) {
        cancelScheduledRenderer();
        disposeRenderer();
        setState('fallback');
        return;
      }

      setState('pending');
      if (isVisible) scheduleRenderer();
    };

    const motionQuery =
      typeof window.matchMedia === 'function'
        ? window.matchMedia('(prefers-reduced-motion: reduce)')
        : null;
    const motionQueryWithLegacyListener = motionQuery as
      | (MediaQueryList & {
          addListener?: (listener: (event: MediaQueryListEvent) => void) => void;
          removeListener?: (listener: (event: MediaQueryListEvent) => void) => void;
        })
      | null;

    if (intersection) {
      intersection.observe(host);
    } else {
      isVisible = true;
      scheduleRenderer();
    }
    resizeObserver?.observe(host);
    document.addEventListener('visibilitychange', handleVisibility);
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    if (motionQueryWithLegacyListener?.addEventListener) {
      motionQueryWithLegacyListener.addEventListener('change', handleMotionPreference);
    } else {
      motionQueryWithLegacyListener?.addListener?.(handleMotionPreference);
    }

    return () => {
      disposed = true;
      stopFrame();
      cancelScheduledRenderer();
      intersection?.disconnect();
      resizeObserver?.disconnect();
      document.removeEventListener('visibilitychange', handleVisibility);
      window.removeEventListener('pointermove', handlePointerMove);
      if (motionQueryWithLegacyListener?.removeEventListener) {
        motionQueryWithLegacyListener.removeEventListener('change', handleMotionPreference);
      } else {
        motionQueryWithLegacyListener?.removeListener?.(handleMotionPreference);
      }
      disposeRenderer();
    };
  }, []);

  return (
    <div
      ref={hostRef}
      className={classNames}
      style={layoutStyle}
      role="img"
      aria-label={label}
      data-testid="journey-three-scene"
      data-journey-scene-state={state}
      data-journey-scene={state === 'ready' ? 'webgl' : 'static'}
    />
  );
}
