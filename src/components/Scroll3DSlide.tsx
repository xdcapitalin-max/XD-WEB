import { useEffect, useRef, useState, type ReactNode } from 'react';
import { computeSectionSlide3D } from '../utils/scroll3d';

interface Scroll3DSlideProps {
  children: ReactNode;
  className?: string;
  direction?: 'left' | 'right' | 'center';
}

/**
 * Apple-style scroll-driven 3D perspective slide wrapper.
 * Tracks element position relative to viewport center and smoothly applies
 * 3D perspective pitch, subtle lateral yaw, Z-depth, and vertical slide motion.
 */
export function Scroll3DSlide({
  children,
  className = '',
  direction = 'center',
}: Scroll3DSlideProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [transformStyle, setTransformStyle] = useState<{
    transform: string;
    opacity: number;
  }>({
    transform:
      'perspective(1400px) translate3d(0px, 0px, 0px) rotateX(0deg) rotateY(0deg) scale(1)',
    opacity: 1,
  });

  useEffect(() => {
    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    let rafId = 0;

    const update = () => {
      rafId = 0;
      const el = ref.current;
      if (!el) return;

      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 900;
      const elementCenter = rect.top + Math.min(rect.height, vh) * 0.5;
      // -1 when below viewport center, 0 when centered, +1 when sliding up past top
      const normalized = (vh * 0.5 - elementCenter) / vh;
      const slide = computeSectionSlide3D(normalized);

      const yawFactor =
        direction === 'left' ? -0.35 : direction === 'right' ? 0.35 : 0.14;
      const rotateYDeg = Number((slide.rotateXDeg * yawFactor).toFixed(2));

      setTransformStyle({
        transform: `perspective(1400px) translate3d(0px, ${slide.translateYpx}px, ${slide.translateZpx}px) rotateX(${slide.rotateXDeg}deg) rotateY(${rotateYDeg}deg) scale(${slide.scale})`,
        opacity: slide.opacity,
      });
    };

    const scheduleUpdate = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
    };
  }, [direction]);

  return (
    <div
      ref={ref}
      style={{
        transform: transformStyle.transform,
        opacity: transformStyle.opacity,
        transformOrigin: 'center center',
        transformStyle: 'preserve-3d',
        willChange: 'transform, opacity',
      }}
      className={`transition-transform duration-200 ease-out ${className}`}
    >
      {children}
    </div>
  );
}
