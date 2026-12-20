import { useEffect, useRef, useState } from 'react';

interface CountUpNumberProps {
  target: number;
  durationMs?: number;
  enabled?: boolean;
  suffix?: string;
  className?: string;
}

export default function CountUpNumber({
  target,
  durationMs = 1800,
  enabled = true,
  suffix = '',
  className = '',
}: CountUpNumberProps) {
  const [value, setValue] = useState(0);
  const [inView, setInView] = useState(false);
  const hasAnimatedRef = useRef(false);
  const spanRef = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    const node = spanRef.current;
    if (!node) return;

    if (typeof IntersectionObserver === 'undefined') {
      setInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!enabled || !inView || hasAnimatedRef.current) return;
    hasAnimatedRef.current = true;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      setValue(target);
      return;
    }

    let rafId = 0;
    const startTime = performance.now();

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / durationMs, 1);
      // Cubic ease-out for a brisk rise and gentle landing on the final figure
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(eased * target));

      if (progress < 1) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        setValue(target);
      }
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [durationMs, enabled, inView, target]);

  return (
    <span ref={spanRef} className={`tabular-nums ${className}`}>
      {value.toLocaleString('en-US')}
      {suffix}
    </span>
  );
}
