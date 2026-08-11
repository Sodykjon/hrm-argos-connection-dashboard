"use client";

// The map ↔ list linkage, and nothing else. It carries a canonical region key,
// never a label: `regionLabel()` output would stop matching the GeoJSON the
// moment the reader switched to Russian (21-components §6.3).

import { createContext, useContext, useMemo, useState } from "react";

export interface RegionHover {
  /** Canonical region key. */
  active: string | null;
  setActive: (name: string | null) => void;
}

/**
 * The default is a live-looking no-op pair rather than `undefined`, so
 * `RankedList` and `RegionMap` render standalone — a route that shows a list
 * with no map must not have to mount a provider to satisfy a hook.
 */
const NO_LINKAGE: RegionHover = { active: null, setActive: () => {} };

const RegionHoverContext = createContext<RegionHover>(NO_LINKAGE);

export function useRegionHover(): RegionHover {
  return useContext(RegionHoverContext);
}

export function RegionHoverProvider(props: {
  children: React.ReactNode;
}): React.ReactElement {
  const [active, setActive] = useState<string | null>(null);
  // Memoised on `active` alone: without it every keystroke elsewhere in the
  // band would hand the map a new context object and force a full re-draw.
  const value = useMemo<RegionHover>(() => ({ active, setActive }), [active]);
  return (
    <RegionHoverContext.Provider value={value}>
      {props.children}
    </RegionHoverContext.Provider>
  );
}
