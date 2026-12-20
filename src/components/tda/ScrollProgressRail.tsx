import { useEffect, useRef } from 'react';

const TICK_COUNT = 12;

/**
 * Minimal fixed left-edge vertical scroll progress rail mirroring the video chrome.
 * Driven exclusively via rAF DOM mutations (zero React re-renders during scroll).
 */
export function ScrollProgressRail() {
  const pctRef = useRef<HTMLSpanElement | null>(null);
  const ticksRef = useRef<Array<HTMLSpanElement | null>>([]);

  useEffect(() => {
    let rafId = 0;

    const update = () => {
      rafId = 0;
      const doc = document.documentElement;
      const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
      const ratio = Math.min(1, Math.max(0, window.scrollY / maxScroll));
      const pct = Math.round(ratio * 100);
      if (pctRef.current) pctRef.current.textContent = `${pct}%`;

      const activeCount = Math.max(1, Math.round(ratio * TICK_COUNT));
      ticksRef.current.forEach((el, idx) => {
        if (!el) return;
        const lit = idx < activeCount;
        el.style.backgroundColor = lit ? '#8FE3FF' : 'rgba(130, 174, 255, 0.22)';
        el.style.width = lit ? '10px' : '6px';
        el.style.boxShadow = lit ? '0 0 8px rgba(92, 203, 255, 0.65)' : 'none';
      });
    };

    const onScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed left-5 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-center gap-2 lg:flex"
    >
      <span className="h-px w-2 bg-[#7CB6FF]/40" />
      <div className="flex flex-col items-center gap-1.5 py-1">
        {Array.from({ length: TICK_COUNT }).map((_, i) => (
          <span
            key={i}
            ref={(el) => {
              ticksRef.current[i] = el;
            }}
            className="block h-[3px] rounded-full transition-[width,background-color] duration-150"
            style={{ width: i === 0 ? '10px' : '6px', backgroundColor: i === 0 ? '#8FE3FF' : 'rgba(130,174,255,0.22)' }}
          />
        ))}
      </div>
      <span ref={pctRef} className="font-mono text-[10px] tracking-wider text-[#9BB6E6]">
        0%
      </span>
    </div>
  );
}
