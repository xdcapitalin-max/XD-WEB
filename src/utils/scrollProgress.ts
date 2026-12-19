import { useEffect, useState, type RefObject } from 'react';

export function clamp01(value: number): number {
  if (!Number.isFinite(value)) return 0;
  if (value <= 0) return 0;
  if (value >= 1) return 1;
  return value;
}

export function mapRange(
  value: number,
  inMin: number,
  inMax: number,
  outMin: number,
  outMax: number
): number {
  if (inMax === inMin) return outMin;
  const t = clamp01((value - inMin) / (inMax - inMin));
  return outMin + (outMax - outMin) * t;
}

export function easeOutCubic(t: number): number {
  const c = clamp01(t);
  return 1 - Math.pow(1 - c, 3);
}

/**
 * Computes normalized 0..1 scroll progression through a pinned/tall section
 * using IntersectionObserver + rAF gating so off-screen sections do zero work
 * and mobile scrolling stays smooth and responsive.
 */
export function useSectionScrollProgress(ref: RefObject<HTMLElement | null>): number {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      setProgress(0.55);
      return;
    }

    let rafId = 0;
    let isNearViewport = true;
    let cachedHeight = el.offsetHeight;
    let cachedVh = window.innerHeight || 900;

    const update = () => {
      const node = ref.current;
      if (!node || !isNearViewport) return;
      const rect = node.getBoundingClientRect();
      const scrollable = Math.max(1, cachedHeight - cachedVh);
      const p = clamp01(-rect.top / scrollable);
      // Coarser delta threshold avoids redundant mobile React re-renders
      setProgress((prev) => (Math.abs(prev - p) > 0.008 || (p === 0 && prev !== 0) || (p === 1 && prev !== 1) ? p : prev));
    };

    const onScroll = () => {
      if (!isNearViewport || rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        update();
      });
    };

    const onResize = () => {
      const node = ref.current;
      if (node) cachedHeight = node.offsetHeight;
      cachedVh = window.innerHeight || 900;
      onScroll();
    };

    let observer: IntersectionObserver | null = null;
    if (typeof IntersectionObserver !== 'undefined') {
      observer = new IntersectionObserver(
        (entries) => {
          isNearViewport = entries.some((entry) => entry.isIntersecting);
          if (isNearViewport) {
            cachedHeight = el.offsetHeight;
            cachedVh = window.innerHeight || 900;
            onScroll();
          }
        },
        { rootMargin: '200px 0px 200px 0px' }
      );
      observer.observe(el);
    }

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      observer?.disconnect();
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
    };
  }, [ref]);

  return progress;
}
