import { useEffect, useRef, useState } from 'react';

interface AnimatedRupeeProps {
  value: number;
  formatter: (val: number) => string;
  className?: string;
}

/**
 * Smoothly interpolates numeric readouts over 180ms without layout jitter.
 * Respects prefers-reduced-motion for instant updates.
 */
export function AnimatedRupee({
  value,
  formatter,
  className = '',
}: AnimatedRupeeProps) {
  const [displayValue, setDisplayValue] = useState(value);
  const currentRef = useRef(value);
  const frameRef = useRef<number | null>(null);

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion || Math.abs(value - currentRef.current) < 1) {
      currentRef.current = value;
      setDisplayValue(value);
      return;
    }

    const startValue = currentRef.current;
    const delta = value - startValue;
    const duration = 180;
    const startTime = performance.now();

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(1, elapsed / duration);
      // Cubic ease-out settling curve
      const eased = 1 - Math.pow(1 - progress, 3);
      const next = startValue + delta * eased;

      currentRef.current = next;
      setDisplayValue(next);

      if (progress < 1) {
        frameRef.current = requestAnimationFrame(tick);
      } else {
        currentRef.current = value;
        setDisplayValue(value);
        frameRef.current = null;
      }
    };

    if (frameRef.current !== null) {
      cancelAnimationFrame(frameRef.current);
    }
    frameRef.current = requestAnimationFrame(tick);

    return () => {
      if (frameRef.current !== null) {
        cancelAnimationFrame(frameRef.current);
      }
    };
  }, [value]);

  return (
    <span className={`tabular-nums-strict ${className}`}>
      {formatter(displayValue)}
    </span>
  );
}
