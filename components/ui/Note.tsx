import type { ReactElement } from "react";

// Caveats sit against the numbers they qualify (D7). Not in the footer, not in a
// tooltip, not in an image — the audits found that failure four times, load-
// bearing facts rendered as grey dust at the bottom of a page nobody reads
// [num-23, audit-tarkib §4.9, audit-vakansiya §4.10, audit-zz §6].
//
// The type step is `body`. Never `micro`, never smaller: a caveat set smaller
// than the claim it qualifies is a caveat the designer did not mean (floor 28).

export type NoteVariant = "source" | "limits";

export interface NoteProps {
  /**
   * "source" → «Манба ва усул», directly under the panel it qualifies.
   * "limits" → «Бу маълумот нимани кўрсатмайди», closes Band 4, at most four
   *            items, each naming the CONSEQUENCE for the reading [num-24].
   */
  variant?: NoteVariant;
  title?: string;
  /** Already-formatted sentences. ≤ 4 when variant === "limits". */
  items: string[];
  id?: string;
}

export function Note({
  variant = "source",
  title,
  items,
  id,
}: NoteProps): ReactElement {
  if (process.env.NODE_ENV !== "production" && variant === "limits" && items.length > 4) {
    // Five limits is a disclaimer; four is a reading instruction. The cap is in
    // the contract because the block that closes Band 4 has to be finishable.
    console.warn(
      `Note: variant="limits" takes at most 4 items, received ${items.length} (00 §7 band 4).`,
    );
  }

  if (variant === "limits") {
    return (
      <section
        id={id}
        className="rounded-panel border border-edge/45 p-6 text-body text-ink-2"
      >
        {title && <h3 className="text-section text-ink">{title}</h3>}
        <ul className="mt-3 list-disc space-y-2 pl-6 marker:text-edge">
          {items.map((s) => (
            <li key={s} className="max-w-[68ch]">
              {s}
            </li>
          ))}
        </ul>
      </section>
    );
  }

  // «Манба ва усул: …» — the title runs into the first sentence, because the
  // note is one statement and a stacked heading would give it the weight of a
  // section it is not.
  const [first, ...rest] = items;
  return (
    <div id={id} className="mt-3 max-w-[68ch] text-body text-ink-2">
      <p>
        {title && <span className="font-semibold">{title}: </span>}
        {first}
      </p>
      {rest.map((s) => (
        <p key={s} className="mt-2">
          {s}
        </p>
      ))}
    </div>
  );
}
