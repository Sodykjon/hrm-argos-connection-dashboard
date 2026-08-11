import type { ReactElement } from "react";

// The map legend (00-design-system.md §4, §9). Rendered by RegionMap internally
// and exported so a non-map classed chart can reuse it.
//
// Two things it exists to guarantee. First, the key must be readable when the
// panel is screenshotted into a Word memo, so the metric is spelled out in words
// rather than implied by the panel it happens to sit under. Second, the ramp
// direction never flips: dark = MORE of the named quantity, always, never "good"
// and never "bad" — which is what kills the defect where one green meant
// «уланган», «low completion», «low pension risk» and «high vacancy» on four
// screens [att-330, audit-shell §4.10].

const SWATCH = [
  "bg-ramp-1",
  "bg-ramp-2",
  "bg-ramp-3",
  "bg-ramp-4",
  "bg-ramp-5",
] as const;

export interface RampKeyProps {
  /** The metric name, spelled out — the key must be readable when screenshotted. */
  metricLabel: string;
  /** Class boundaries low→high, already formatted. 4 strings for 5 classes. */
  breaks: string[];
  /** Both observed endpoints, already formatted. REQUIRED when relative. */
  endpoints?: [string, string];
  regime: "absolute" | "relative";
  /** Show the «маълумот йўқ» hatch swatch. */
  noData?: boolean;
  labels: { relative: string; noData: string };
  className?: string;
}

export function RampKey({
  metricLabel,
  breaks,
  endpoints,
  regime,
  noData,
  labels,
  className,
}: RampKeyProps): ReactElement {
  if (
    process.env.NODE_ENV !== "production" &&
    regime === "relative" &&
    !endpoints
  ) {
    // Floor 41. A relative ramp with no endpoints prints five swatches and no
    // scale — the reader is shown five shades of a quantity whose range is
    // nowhere on the page, which is worse than not drawing the map.
    console.warn(
      "RampKey: regime=\"relative\" requires `endpoints`; breaksOf() returns [] for a relative metric (00 §4, floor 41).",
    );
  }

  return (
    <div className={`text-micro text-ink-2 ${className ?? ""}`}>
      <p>{metricLabel}</p>
      <div className="mt-2 flex flex-wrap items-center gap-2">
        {/* Relative regime: both observed endpoints are printed as the ends of
            the ramp, because the class boundaries do not exist as numbers. */}
        {regime === "relative" && endpoints && (
          <span className="num">{endpoints[0]}</span>
        )}

        {SWATCH.map((bg, i) => (
          <span key={bg} className="flex items-center gap-2">
            {/* Every swatch is edge-stroked: ramp class 1 is 1.23:1 against
                panel and would otherwise be an invisible box (00 §4). */}
            <span
              className={`inline-block h-3 w-6 border border-edge ${bg}`}
              aria-hidden="true"
            />
            {/* A break value sits between the two classes it separates, so the
                reader never has to guess which side of the number a shade is. */}
            {regime === "absolute" && breaks[i] !== undefined && (
              <span className="num">{breaks[i]}</span>
            )}
          </span>
        ))}

        {regime === "relative" && endpoints && (
          <span className="num">{endpoints[1]}</span>
        )}

        {noData && (
          <span className="flex items-center gap-2">
            <svg
              width="24"
              height="12"
              aria-hidden="true"
              focusable="false"
              className="inline-block"
            >
              <rect
                x="0"
                y="0"
                width="24"
                height="12"
                fill="url(#hatch-edge)"
                strokeWidth="1"
                className="stroke-edge"
              />
            </svg>
            <span>{labels.noData}</span>
          </span>
        )}
      </div>

      {/* «Шкала нисбий» is a statement about how to read every shade above it,
          so it is words, printed, not an asterisk (00 §4). */}
      {regime === "relative" && <p className="mt-1">{labels.relative}</p>}
    </div>
  );
}
