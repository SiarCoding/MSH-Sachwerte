"use client";

import { useEffect, useRef } from "react";
import { animate, useInView, useReducedMotion } from "motion/react";

type Props = { to: number; decimals?: number; className?: string };

const format = (value: number, decimals: number) =>
  value.toLocaleString("de-DE", { minimumFractionDigits: decimals, maximumFractionDigits: decimals });

/** Counts up once when scrolled into view. The final value is in the HTML for crawlers and assistive tech. */
export function CountUp({ to, decimals = 0, className }: Props) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reduced = useReducedMotion();

  useEffect(() => {
    const node = ref.current;
    if (!node || reduced) return;
    if (!inView) {
      node.textContent = format(0, decimals);
      return;
    }
    const controls = animate(0, to, {
      duration: 1.6,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => {
        node.textContent = format(v, decimals);
      },
    });
    return () => controls.stop();
  }, [inView, reduced, to, decimals]);

  return (
    <span className={className}>
      <span className="sr-only">{format(to, decimals)}</span>
      <span ref={ref} aria-hidden="true">
        {format(to, decimals)}
      </span>
    </span>
  );
}
