import type { ReactElement } from "react";
import { AsOf, SeedBadge } from "./AsOf";

// Band 0 — Сарлавҳа. Which question this screen answers, and how current the
// answer is (00-design-system.md §7).
//
// `sources` is an array because a route that mixes three datasets must show
// three stamps, each with its own date and its own population: the overview
// currently stacks 02.07, 24.07 and 06.08 figures with no seam and no date
// anywhere, which is floor 19 and floor 27 failing together
// [audit-overview §4.2, audit-data §6.1].
//
// Must NOT contain a figure, a chart, a control, a metric name as the heading,
// or the same string the active nav item shows.

export interface SourceStamp {
  /** «01.01.2026 ҳолатига» — build with S.ui.asOf(fmtDate(iso)). */
  asOf: string;
  /** «14 ҳудудий «Кадр» дафтари» — where the numbers come from. */
  source: string;
  /** The population this dataset covers: «544 674 ходим», «3 886 ташкилот». */
  population?: string;
  /** true when getLatest*() returned isSeed. */
  seed?: boolean;
  /** «Захира нусха» = S.ui.seed — required whenever seed is true. Sentence case. */
  seedLabel?: string;
  /** «тизимга юкланмаган» = S.ui.seedHint — the claim the badge abbreviates. */
  seedHint?: string;
}

export interface PageHeadProps {
  /** The single question this route answers. Unique across all routes [ds-1]. */
  title: string;
  /** One stamp per dataset on the page. */
  sources: SourceStamp[];
  id?: string;
}

export function PageHead({ title, sources, id }: PageHeadProps): ReactElement {
  return (
    <header id={id}>
      {/* The only <h1> on the page, written as the question the route answers —
          not as the name of the metric it happens to compute. */}
      <h1 className="max-w-[68ch] text-title">{title}</h1>

      <div className="mt-3 flex flex-col gap-2">
        {sources.map((s) => (
          <div
            key={`${s.asOf}${s.source}`}
            className="flex flex-wrap items-center gap-2"
          >
            <AsOf asOf={s.asOf} source={s.source} population={s.population} />
            {/* The badge is real text in --color-alarm, not a colour (floor 20),
                and the sentence it abbreviates sits beside it in ink-2 rather
                than being crammed into a 33-character all-caps label
                (00 §13 item 22). */}
            {s.seed && s.seedLabel && <SeedBadge label={s.seedLabel} />}
            {s.seed && s.seedHint && (
              <span className="text-micro text-ink-2">{s.seedHint}</span>
            )}
          </div>
        ))}
      </div>
    </header>
  );
}
