"use client";

import { useCountUp } from "@/components/useCountUp";
import { useInViewOnce } from "@/components/useInViewOnce";

interface AnimatedNumberProps {
  value: number;
  className?: string;
  duration?: number;
}

export function AnimatedNumber({ value, className = "", duration }: AnimatedNumberProps) {
  const { ref, inView } = useInViewOnce<HTMLSpanElement>(0.15);
  const display = useCountUp(value, { duration, enabled: inView });

  return (
    <span ref={ref} className={`tabular-nums ${className}`}>
      {display}
    </span>
  );
}
