import type { ReactElement } from "react";

// The two textures the product is allowed to paint (00-design-system.md §3, §9).
// They live here, rendered exactly once by app/layout.tsx immediately inside
// <body>, because a <pattern> is resolved by id across the whole document: every
// ShtatRule on the page — server-rendered, in a table cell, in a ranked row —
// references them with fill="url(#hatch-blue)" and none of them carries its own
// copy. A per-instance <defs> would put one pattern per table row into the DOM.
//
// ECharts marks do NOT use these; they use the HATCH_BLUE / HATCH_EDGE decals
// from lib/echarts.ts, which are the same geometry expressed in ECharts' own
// decal grammar.
//
// Geometry, identical for both and fixed by the design system: 45°, 2 px stroke,
// 6 px pitch. Written as a 6×6 tile holding one vertical 2 px line and rotated
// 45°, which is the only formulation whose pitch stays 6 px after rotation.
export function SvgDefs(): ReactElement {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      width="0"
      height="0"
      className="absolute"
    >
      <defs>
        {/* Overfill (ўриндошлик) and projected values. Blue: it is still the
            quantity that exists, drawn past the ink 100 % rule. */}
        <pattern
          id="hatch-blue"
          width="6"
          height="6"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(45)"
        >
          <line
            x1="1"
            y1="0"
            x2="1"
            y2="6"
            stroke="var(--color-blue)"
            strokeWidth="2"
          />
        </pattern>

        {/* «Маълумот йўқ». Never a flat grey — a flat grey is indistinguishable
            from ramp class 1 at 1.33:1 and reads as a low value rather than as
            an absent one [enc-28, num-15]. */}
        <pattern
          id="hatch-edge"
          width="6"
          height="6"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(45)"
        >
          <line
            x1="1"
            y1="0"
            x2="1"
            y2="6"
            stroke="var(--color-edge)"
            strokeWidth="2"
          />
        </pattern>
      </defs>
    </svg>
  );
}
