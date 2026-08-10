# Lead observations — from rendering the live pages (10.08.2026)

These come from screenshotting the running dev server at 1440×3000 with headless Chrome,
not from reading code. They are evidence, not opinion. Treat them as findings of the
audit phase.

## 1. The pages render blank above the fold — BLOCKING

`components/motion/Reveal.tsx` (`Reveal` / `RevealGroup` / `RevealItem`) starts its
children at opacity 0 and animates them in on intersection. At capture time on `/` and
`/tarkib`, everything wrapped in it was still invisible: on `/tarkib` roughly 600px of
empty page sat between the title and the first visible panel, swallowing the hero, the
four KPI tiles and the map/ranking board. On `/` only the hero card had appeared;
the rest of the page was an empty dark column.

Why this matters beyond a screenshot artefact:

- The leadership workflow for this product is *screenshot a panel, paste it into a Word
  or PowerPoint report for the minister*. A page that is blank until scrolled produces a
  blank paste.
- Any print or PDF export inherits the same emptiness.
- It makes first paint an empty page on a slow machine, which reads as "broken", and the
  reader's first act is to doubt the tool.

The redesign must render content visible by default. Entrance motion, if kept at all,
may only animate from a visible state (e.g. a small translate), never from opacity 0,
and must never gate content on an IntersectionObserver.

## 2. Animated counters make the page briefly state a false number — BLOCKING

`components/motion/AnimatedNumber.tsx` counts up from zero. The captured `/` hero reads:

> **0,0%** — «3 886 дан **0** та ташкилот уланган»

Zero connected organisations is a false statement about the country, rendered in the
largest type on the page. A dashboard whose headline figure is wrong for the first
second of every visit has traded credibility for an effect. Counters go on the delete
list; figures render at their true value on first paint.

## 3. Colour on `/tarkib` is decorative, and one ramp is actively misleading

- "Ходимлар таркиби" draws five category bars in blue, green, amber, amber and grey.
  The categories are not statuses; nothing is good or bad; the colours mean nothing and
  the reader spends attention decoding them anyway.
- The regions table's "Врач таъминоти" column uses a red → orange → yellow → green
  rainbow. Two defects: a sequential quantity is encoded on a diverging rainbow ramp,
  and green is assigned to 91,3% when the normative target is 100%. The best region in
  the country is coloured as though it were fine. The ramp is telling the reader the
  opposite of what the data says.

## 4. Nothing on any screen states a conclusion

Both captured pages present figures and stop. `/tarkib` shows 506 810 authorised posts,
544 674 people, 74,0% doctor coverage, a 9-column regional table and two paragraphs of
caveats — and never says that the doctor tier is a quarter empty while the middle tier
is overfilled, which is the finding the whole dataset exists to deliver. The reader is
made to do the analysis the product should have done.

## 5. Density without hierarchy

On the visible part of `/tarkib`: the regional table carries 9 columns × 15 rows, and
"Малака тоифасиз 378 743 · 69,5%" — two thirds of the national workforce holding no
qualification category, arguably the most alarming figure on the page — is set at the
same size and weight as the decree-leave count beside it. Everything is the same
loudness, so nothing is heard.

## 6. Caveats are grey dust

Both pages end with two long low-contrast paragraphs of source and quality notes. They
contain material the reader genuinely needs (the "таъминланиш" column was recomputed
because the source column is wrong; the summary row in the source files is broken). Set
as footer dust, they will not be read, and the product carries the reputational risk of
having "disclosed" something nobody saw.

## 7. Chrome details worth fixing

- The masthead carries a live clock that captured as `--:--:--`. A placeholder clock
  reads as a fault.
- The navigation is seven pills in two captioned groups on one row, with one pill
  highlighted gold. The highlight asserts an importance the content does not justify,
  and there is no indication of where a first-time reader should start.
- A marquee ticker of region names scrolls across the top of `/`. It is motion competing
  with the headline figure directly beneath it.

## Verification note

Screenshots live in the session scratchpad under `before/`. The `/tarkib/[region]`
capture returned a near-empty file, most likely a bad slug in the capture script rather
than a product defect — do not treat it as evidence either way.
