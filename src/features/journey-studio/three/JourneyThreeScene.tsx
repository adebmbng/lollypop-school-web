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

type IdleWindow = Window & {
  requestIdleCallback?: (callback: () => void) => number;
  cancelIdleCallback?: (handle: number) => void;
};

function sceneOptionsFromProps(props: JourneyThreeSceneProps): JourneySceneOptions {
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
  ...props
}: JourneyThreeSceneProps) {
  const hostRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rendererRef = useRef<JourneySceneRenderer | null>(null);
  const optionsRef = useRef<JourneySceneOptions>(sceneOptionsFromProps(props));
  const frameRef = useRef<number | null>(null);
  const [state, setState] = useState<JourneySceneState>('pending');
  const classNames = className ? `${styles.scene} ${className}` : styles.scene;

  optionsRef.current = sceneOptionsFromProps(props);

  useEffect(() => {
    const host = hostRef.current;
    const canvas = canvasRef.current;
    if (!host || !canvas) return undefined;

    if (!shouldUseJourneyScene()) {
      setState('fallback');
      return undefined;
    }

    let disposed = false;
    let isVisible = false;
    let pageVisible = !document.hidden;
    let idleHandle: number | null = null;

    const browserWindow = window as IdleWindow;

    const stopFrame = () => {
      if (frameRef.current === null) return;
      window.cancelAnimationFrame(frameRef.current);
      frameRef.current = null;
    };

    const renderFrame = (now: number) => {
      frameRef.current = null;
      if (disposed || !pageVisible || !isVisible) return;
      rendererRef.current?.render(now);
      frameRef.current = window.requestAnimationFrame(renderFrame);
    };

    const startFrame = () => {
      if (
        disposed ||
        !pageVisible ||
        !isVisible ||
        rendererRef.current === null ||
        frameRef.current !== null
      ) {
        return;
      }
      frameRef.current = window.requestAnimationFrame(renderFrame);
    };

    const resize = () => {
      const bounds = host.getBoundingClientRect();
      rendererRef.current?.resize(bounds.width, bounds.height);
    };

    const startRenderer = () => {
      idleHandle = null;
      if (disposed || !isVisible || rendererRef.current) return;

      try {
        rendererRef.current = createJourneySceneRenderer(canvas, () => optionsRef.current);
        resize();
        setState('ready');
        startFrame();
      } catch {
        setState('error');
      }
    };

    const scheduleRenderer = () => {
      if (disposed || !isVisible || rendererRef.current || idleHandle !== null) return;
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
      if (pageVisible) startFrame();
      else stopFrame();
    };

    const handlePointerMove = (event: PointerEvent) => {
      if (!optionsRef.current.interactive || !rendererRef.current) return;
      const bounds = host.getBoundingClientRect();
      const width = Math.max(1, bounds.width);
      const height = Math.max(1, bounds.height);
      rendererRef.current.setPointer(
        ((event.clientX - bounds.left) / width) * 2 - 1,
        ((event.clientY - bounds.top) / height) * 2 - 1,
      );
    };

    if (intersection) {
      intersection.observe(host);
    } else {
      isVisible = true;
      scheduleRenderer();
    }
    resizeObserver?.observe(host);
    document.addEventListener('visibilitychange', handleVisibility);
    host.addEventListener('pointermove', handlePointerMove);

    return () => {
      disposed = true;
      stopFrame();
      cancelScheduledRenderer();
      intersection?.disconnect();
      resizeObserver?.disconnect();
      document.removeEventListener('visibilitychange', handleVisibility);
      host.removeEventListener('pointermove', handlePointerMove);
      rendererRef.current?.dispose();
      rendererRef.current = null;
    };
  }, []);

  return (
    <div
      ref={hostRef}
      className={classNames}
      role="img"
      aria-label={label}
      data-testid="journey-three-scene"
      data-journey-scene-state={state}
      data-journey-scene={state === 'ready' ? 'webgl' : 'static'}
    >
      <canvas ref={canvasRef} className={styles.canvas} aria-hidden="true" />
    </div>
  );
}
