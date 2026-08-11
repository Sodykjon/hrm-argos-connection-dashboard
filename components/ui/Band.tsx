import type { ReactElement, ReactNode } from "react";

// One of the six bands of the reading grammar (00-design-system.md §6, D6):
// Head → Хулоса → Уч далил → Қаерда → Тафсилот → Топшириқ, same order and same
// rhythm on every analytical route, so a reader learns the product once.
//
// The 48 px band-to-band gap lives here and only here. A route that adds its own
// vertical margin between bands is why the rhythm drifted across seven screens
// in the first place — do not add one.

export interface BandProps {
  /** Anchor target; scroll-margin-top is handled globally in app/globals.css. */
  id?: string;
  children: ReactNode;
  className?: string;
}

export function Band({ id, children, className }: BandProps): ReactElement {
  return (
    <section id={id} className={`mt-12 ${className ?? ""}`}>
      {children}
    </section>
  );
}
