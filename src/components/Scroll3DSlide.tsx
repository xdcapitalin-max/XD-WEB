import { useEffect, useRef, type ReactNode } from 'react';
import { computeSectionSlide3D } from '../utils/scroll3d';

interface Scroll3DSlideProps {
  children: ReactNode;
  className?: string;
  direction?: 'left' | 'right' | 'center';
}

/**
 * High-FPS scroll-driven 3D perspective slide wrapper.
 * Mutates element transforms directly inside requestAnimationFrame (zero React
 * re-renders on scroll and no CSS transition fighting JS rAF frames).
 */
export function Scroll3DSlide({
  children,
  className = '',
  direction = 'center',
}: Scroll3DSlideProps) {
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof window === 'undefined') return;

    const reduced =
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      el.style.transform = 'none';
      el.style.opacity = '1';
      return;
    }

    const isCompactMobile =
      window.matchMedia?.('(pointer: coarse)').matches ||
      window.innerWidth < 768;

    let rafId = 0;
    let isNearViewport = true;

    const applySlide = () => {
      rafId = 0;
      const node = ref.current;
      if (!node || !isNearViewport) return;

      const rect = node.getBoundingClientRect();
      const vh = window.innerHeight || 900;
      const elementCenter = rect.top + Math.min(rect.height, vh) * 0.5;
      const normalized = (vh * 0.5 - elementCenter) / vh;
      const slide = computeSectionSlide3D(normalized);

      if (isCompactMobile) {
        // Mobile GPU-friendly path: featherlight depth & pitch without nested preserve-3d layer stalls
        const mobileRotateX = Number((slide.rotateXDeg * 0.35).toFixed(2));
        const mobileY = Number((slide.translateYpx * 0.45).toFixed(1));
        const mobileScale = Number((1 - (1 - slide.scale) * 0.55).toFixed(4));
        if (mobileRotateX === 0 && mobileY === 0 && mobileScale === 1) {
          node.style.transform = 'translate3d(0, 0, 0)';
        } else {
          node.style.transform = `perspective(1000px) translate3d(0px, ${mobileY}px, 0px) rotateX(${mobileRotateX}deg) scale(${mobileScale})`;
        }
        node.style.opacity = String(slide.opacity);
        return;
      }

      const yawFactor =
        direction === 'left' ? -0.35 : direction === 'right' ? 0.35 : 0.14;
      const rotateYDeg = Number((slide.rotateXDeg * yawFactor).toFixed(2));

      if (
        slide.rotateXDeg === 0 &&
        slide.translateYpx === 0 &&
        slide.translateZpx === 0 &&
        slide.scale === 1
      ) {
        node.style.transform =
          'perspective(1400px) translate3d(0px, 0px, 0px) rotateX(0deg) rotateY(0deg) scale(1)';
      } else {
        node.style.transform = `perspective(1400px) translate3d(0px, ${slide.translateYpx}px, ${slide.translateZpx}px) rotateX(${slide.rotateXDeg}deg) rotateY(${rotateYDeg}deg) scale(${slide.scale})`;
      }
      node.style.opacity = String(slide.opacity);
    };

    const scheduleUpdate = () => {
      if (!rafId && isNearViewport) {
        rafId = window.requestAnimationFrame(applySlide);
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        isNearViewport = entry.isIntersecting;
        if (isNearViewport) {
          scheduleUpdate();
        }
      },
      { rootMargin: '260px 0px' }
    );
    observer.observe(el);

    applySlide();
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
    };
  }, [direction]);

  return (
    <div
      ref={ref}
      style={{
        transformOrigin: 'center center',
        willChange: 'transform, opacity',
      }}
      className={className}
    >
      {children}
    </div>
  );
}
