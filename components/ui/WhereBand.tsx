"use client";

// Band 3 — «ҚАЕРДА» (21-components §1.21). It owns the hover state and hands
// it to both children through RegionHoverProvider.
//
// The list and the map arrive as ELEMENTS, not as data: a React element is
// serializable across the RSC boundary and a render callback is not, so the
// route builds both in its Server Component and this layout only places them.
//
// The list is first in DOM order at every width. That is not a layout
// preference — it is D8: the ranked list is the decision object and the map's
// text alternative, and a reader on a keyboard meets it first.

import { RegionHoverProvider } from "@/components/ui/region-hover";

export interface WhereBandProps {
  id?: string;
  /** <h2>: «ҚАЕРДА — врач таъминоти, энг пастдан». */
  title: string;
  hint?: string;
  /** <RankedList/>. Required — the list is primary. */
  list: React.ReactNode;
  /** <RegionMap/>. Optional: a route with no geographic cut omits it. */
  map?: React.ReactNode;
  /**
   * true => the map sits BELOW the list at every width. Set it whenever the
   * observed spread is under 15 pp (D8) — a five-class ramp over a 1 pp spread
   * is a picture of rounding error.
   */
  mapBelow?: boolean;
}

export function WhereBand({
  id,
  title,
  hint,
  list,
  map,
  mapBelow,
}: WhereBandProps): React.ReactElement {
  const headingId = id ? `${id}-h` : undefined;

  return (
    <section id={id} aria-labelledby={headingId} className="mt-12">
      <h2 id={headingId} className="text-section text-ink">
        {title}
      </h2>
      {hint ? <p className="mt-1 text-micro text-ink-2">{hint}</p> : null}

      <RegionHoverProvider>
        <div
          className={
            map && !mapBelow
              ? "mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12"
              : "mt-6 flex flex-col gap-6"
          }
        >
          <div className={map && !mapBelow ? "lg:col-span-5" : undefined}>
            {list}
          </div>
          {map ? (
            <div className={!mapBelow ? "lg:col-span-7" : undefined}>{map}</div>
          ) : null}
        </div>
      </RegionHoverProvider>
    </section>
  );
}
