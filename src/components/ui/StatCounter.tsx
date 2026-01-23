'use client';

import {
  animate,
  useInView,
  useIsomorphicLayoutEffect,
  useMotionValue,
  motion,
} from 'framer-motion';
import { useRef } from 'react';

// Renamed to avoid calling useLayoutEffect on server
const useIsomorphicEffect =
  typeof window !== 'undefined' ? useIsomorphicLayoutEffect : (f: any) => f();

interface StatCounterProps {
  value: number;
  suffix?: string;
  label: string;
}

export default function StatCounter({
  value,
  suffix = '',
  label,
}: StatCounterProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true });
  const motionValue = useMotionValue(0);

  useIsomorphicEffect(() => {
    if (inView) {
      animate(motionValue, value, {
        duration: 2,
        ease: 'easeOut',
      });
    }
  }, [inView, value, motionValue]);

  // Use state to force re-render with rounded value for display
  // Or simpler: use a ref for the text content
  const textRef = useRef<HTMLSpanElement>(null);

  useIsomorphicEffect(() => {
    return motionValue.on('change', (latest) => {
      if (textRef.current) {
        textRef.current.textContent = Math.floor(latest).toLocaleString();
      }
    });
  }, [motionValue]);

  return (
    <div ref={ref} className="flex flex-col items-center">
      <div className="flex items-baseline text-2xl font-bold text-foreground">
        <span ref={textRef}>0</span>
        <span className="text-primary">{suffix}</span>
      </div>
      <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
        {label}
      </span>
    </div>
  );
}
