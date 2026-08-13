import { useEffect } from 'react';
import type { RefObject } from 'react';
import { useEnhancedMotion } from './useEnhancedMotion';

export interface SceneParallaxOptions {
  /** Scroll response in pixels per pixel of distance from the viewport centre. */
  scrollStrength?: number;
  /** Hard cap for the scroll response so the scene never drifts away. */
  maxOffset?: number;
  /** Pointer response in CSS pixels on fine-pointer devices. */
  pointerStrength?: number;
}

const clamp = (value: number, min: number, max: number) => Math.min(Math.max(value, min), max);

/**
 * Drives three compositor-friendly depth layers from scroll and pointer
 * position. It never changes layout, does not hijack scrolling, and stops
 * doing work when the scene is off-screen or the document is hidden.
 */
export function useSceneParallax(
  ref: RefObject<HTMLElement | null>,
  { scrollStrength = 0.06, maxOffset = 44, pointerStrength = 8 }: SceneParallaxOptions = {},
): void {
  const enhancedMotion = useEnhancedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (!enhancedMotion) {
      el.dataset.motionMode = 'static';
      return () => {
        delete el.dataset.motionMode;
      };
    }

    el.dataset.motionMode = 'enhanced';
    let frame = 0;
    let visible = true;
    let pointerX = 0;
    let pointerY = 0;

    const write = () => {
      frame = 0;
      if (!visible || document.hidden) return;

      const rect = el.getBoundingClientRect();
      const viewportCenter = window.innerHeight / 2;
      const sceneCenter = rect.top + rect.height / 2;
      const scrollOffset = clamp(
        -(sceneCenter - viewportCenter) * scrollStrength,
        -maxOffset,
        maxOffset,
      );

      const setLayer = (name: 'back' | 'mid' | 'front', factor: number) => {
        el.style.setProperty(`--scene-${name}-x`, `${(pointerX * factor).toFixed(2)}px`);
        el.style.setProperty(
          `--scene-${name}-y`,
          `${(scrollOffset * factor + pointerY * factor).toFixed(2)}px`,
        );
      };

      setLayer('back', 0.35);
      setLayer('mid', 0.7);
      setLayer('front', 1);
    };

    const requestWrite = () => {
      if (!frame) frame = requestAnimationFrame(write);
    };

    const onScroll = () => requestWrite();
    const onResize = () => requestWrite();
    const onVisibilityChange = () => {
      if (document.hidden) {
        if (frame) cancelAnimationFrame(frame);
        frame = 0;
      } else {
        requestWrite();
      }
    };
    const onPointerMove = (event: PointerEvent) => {
      const rect = el.getBoundingClientRect();
      const normalizedX = (event.clientX - rect.left) / Math.max(rect.width, 1) - 0.5;
      const normalizedY = (event.clientY - rect.top) / Math.max(rect.height, 1) - 0.5;
      pointerX = clamp(-normalizedX * pointerStrength, -pointerStrength, pointerStrength);
      pointerY = clamp(-normalizedY * pointerStrength, -pointerStrength, pointerStrength);
      requestWrite();
    };
    const onPointerLeave = () => {
      pointerX = 0;
      pointerY = 0;
      requestWrite();
    };

    let observer: IntersectionObserver | undefined;
    if ('IntersectionObserver' in window) {
      observer = new IntersectionObserver(
        ([entry]) => {
          visible = entry?.isIntersecting ?? true;
          el.dataset.motionVisible = visible ? 'true' : 'false';
          if (visible) requestWrite();
        },
        { threshold: 0 },
      );
      observer.observe(el);
    } else {
      el.dataset.motionVisible = 'true';
    }

    requestWrite();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });
    document.addEventListener('visibilitychange', onVisibilityChange);

    if (window.matchMedia?.('(pointer: fine)').matches) {
      el.addEventListener('pointermove', onPointerMove);
      el.addEventListener('pointerleave', onPointerLeave);
    }

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      document.removeEventListener('visibilitychange', onVisibilityChange);
      el.removeEventListener('pointermove', onPointerMove);
      el.removeEventListener('pointerleave', onPointerLeave);
      observer?.disconnect();
      if (frame) cancelAnimationFrame(frame);
      delete el.dataset.motionMode;
      delete el.dataset.motionVisible;
      for (const name of ['back', 'mid', 'front']) {
        el.style.removeProperty(`--scene-${name}-x`);
        el.style.removeProperty(`--scene-${name}-y`);
      }
    };
  }, [enhancedMotion, maxOffset, pointerStrength, ref, scrollStrength]);
}
