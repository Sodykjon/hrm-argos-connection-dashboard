"use client";

import { useEffect, useRef, useState } from "react";
import { animate, useReducedMotion } from "motion/react";
import { fmtInt } from "@/lib/format";

function fmt(v: number, kind: "int" | "pct"): string {
  if (kind === "pct") return `${v.toFixed(1).replace(".", ",")}%`;
  return fmtInt(v);
}

/** Renders the REAL formatted value in the server HTML (no counting up from
 *  zero — screenshots and no-JS renders show the data). After hydration it
 *  does one subtle settle from ~90% of the value, and re-animates from the
 *  previous value whenever `value` changes. Formats internally (no function
 *  props cross the server→client boundary). Respects reduced motion. */
export function AnimatedNumber({
  value,
  className,
  kind = "int",
  duration = 1.2,
}: {
  value: number;
  className?: string;
  kind?: "int" | "pct";
  duration?: number;
}) {
  const [display, setDisplay] = useState(value);
  const prev = useRef<number | null>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    const from = prev.current ?? value * 0.9;
    prev.current = value;
    if (reduce || from === value) {
      setDisplay(value);
      return;
    }
    const controls = animate(from, value, {
      duration,
      ease: [0.2, 0.7, 0.2, 1],
      onUpdate: (v) => setDisplay(v),
    });
    return () => controls.stop();
  }, [value, reduce, duration]);

  return <span className={className}>{fmt(display, kind)}</span>;
}
