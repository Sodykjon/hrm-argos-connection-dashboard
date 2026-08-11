import type { ReactElement } from "react";

// The numeral itself, so the type step, the face and the .num class are decided
// once (00-design-system.md §5). Replaces motion/AnimatedNumber: the value is in
// the server HTML at its true magnitude, because a number that counts up from
// zero renders «0 ташкилот уланган» in the largest type on the page for 1,2 s of
// every visit — a false claim, told confidently (D11).
//
// There is deliberately NO responsive prop and no clamp: figure-xl is 44 px at
// 320 px and at 1920 px (floor 36). The arithmetic clears — the widest governing
// figure in the product is «26 048», about 165 px in Plex Mono 600 at 44 px,
// inside a narrowest column of 358 px.

export interface FigureProps {
  size: "xl" | "md";
  /** Already formatted. Exactly ONE size="xl" instance may exist per route. */
  value: string;
  /** The denominator or basis — «101 654 ставкадан». Required for any share. */
  denominator?: string;
  /** A short name above the figure, `label` step. */
  label?: string;
  /**
   * "alarm" only when a numeric threshold PRINTED ON THE SAME SCREEN is
   * breached. Max 3 alarm marks per viewport (D4).
   */
  tone?: "ink" | "alarm";
  className?: string;
}

export function Figure({
  size,
  value,
  denominator,
  label,
  tone = "ink",
  className,
}: FigureProps): ReactElement {
  return (
    <div className={className}>
      {label && <div className="text-label text-ink-2">{label}</div>}
      <div
        className={`num ${size === "xl" ? "text-figure-xl" : "text-figure-md"} ${
          tone === "alarm" ? "text-alarm" : "text-ink"
        }`}
      >
        {value}
      </div>
      {/* Floor 21: every percentage shows its denominator in the same component.
          There is no exception, so the denominator is never a sibling somebody
          can forget to render. */}
      {denominator && (
        <div className="mt-1 text-micro text-ink-2">{denominator}</div>
      )}
    </div>
  );
}
