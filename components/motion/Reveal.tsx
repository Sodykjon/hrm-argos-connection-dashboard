import {
  Children,
  cloneElement,
  isValidElement,
  type CSSProperties,
  type ReactElement,
  type ReactNode,
} from "react";

/**
 * «Терминал» entrance: plain server-rendered divs carrying the CSS `.rise`
 * animation (load-time only, not scroll-linked). Content is fully present in
 * the server HTML — no IntersectionObserver, no opacity:0 before hydration,
 * so screenshots and no-JS renders always show the data.
 */

function cx(...parts: (string | undefined)[]) {
  return parts.filter(Boolean).join(" ") || undefined;
}

const MAX_STAGGER = 0.3; // cap the total entrance choreography

/** Single rise-in on page load. `y` is kept for prop compatibility (the CSS
 *  animation uses a fixed 8px offset). */
export function Reveal({
  children,
  className,
  delay = 0,
  y: _y = 16,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}) {
  const d = Math.min(Math.max(delay, 0), MAX_STAGGER);
  return (
    <div
      className={cx("rise", className)}
      style={d > 0 ? { animationDelay: `${d}s` } : undefined}
    >
      {children}
    </div>
  );
}

/** Stagger container — children (usually <RevealItem>) get an increasing
 *  animation-delay; the total stagger is capped at ~0.3s. */
export function RevealGroup({
  children,
  className,
  stagger = 0.07,
}: {
  children: ReactNode;
  className?: string;
  stagger?: number;
}) {
  const items = Children.toArray(children);
  const step =
    items.length > 1 ? Math.min(stagger, MAX_STAGGER / (items.length - 1)) : 0;
  return (
    <div className={className}>
      {items.map((child, i) => {
        const delay = i * step;
        if (!isValidElement(child) || delay <= 0) return child;
        return cloneElement(child as ReactElement<{ style?: CSSProperties }>, {
          style: { animationDelay: `${delay.toFixed(3)}s` },
        });
      })}
    </div>
  );
}

/** One staggered child. `y` kept for prop compatibility; `style` is injected
 *  by RevealGroup to carry the stagger delay. */
export function RevealItem({
  children,
  className,
  y: _y = 18,
  style,
}: {
  children: ReactNode;
  className?: string;
  y?: number;
  style?: CSSProperties;
}) {
  return (
    <div className={cx("rise", className)} style={style}>
      {children}
    </div>
  );
}
