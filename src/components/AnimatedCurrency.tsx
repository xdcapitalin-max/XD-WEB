import { useEffect, useRef, useState } from 'react';
import { formatINR } from '../utils/calculator';

interface AnimatedCurrencyProps {
  value: number;
  className?: string;
  durationMs?: number;
}

/**
 * Smoothly animates Indian Rupee numerical changes via requestAnimationFrame.
 * Respects prefers-reduced-motion by snapping cleanly to the exact value.
 */
export function AnimatedCurrency({
  value,
  className = '',
  durationMs = 420,
}: AnimatedCurrencyProps) {
  const [display, setDisplay] = useState(value);
  const currentRef = useRef(value);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced || Math.abs(value - currentRef.current) < 1) {
      currentRef.current = value;
      setDisplay(value);
      return;
    }

    const from = currentRef.current;
    const to = value;
    const start = performance.now();
    let rafId = 0;

    const frame = (now: number) => {
      const t = Math.min(1, (now - start) / durationMs);
      const eased = 1 - Math.pow(1 - t, 3);
      const next = from + (to - from) * eased;
      currentRef.current = next;
      setDisplay(next);
      if (t < 1) {
        rafId = window.requestAnimationFrame(frame);
      } else {
        currentRef.current = to;
        setDisplay(to);
      }
    };

    rafId = window.requestAnimationFrame(frame);
    return () => window.cancelAnimationFrame(rafId);
  }, [value, durationMs]);

  return <span className={`tabular-nums ${className}`}>{formatINR(display)}</span>;
}
