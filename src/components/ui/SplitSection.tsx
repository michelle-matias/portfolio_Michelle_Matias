import type { ReactNode } from "react";

type SplitSectionProps = {
  /** Used for the heading's `id`, so it must be unique on the page. */
  id: string;
  title: string;
  children: ReactNode;
};

/** A heading that stays beside its content on wide screens. */
export function SplitSection({ id, title, children }: SplitSectionProps) {
  return (
    <section
      aria-labelledby={id}
      className="grid grid-cols-1 gap-space-lg border-t pt-space-xl lg:grid-cols-[1fr_2fr] print:gap-space-sm print:pt-space-md"
    >
      <h2
        id={id}
        className="text-headline-md lg:sticky lg:top-[calc(var(--header-height)+var(--spacing-space-lg))] lg:self-start"
      >
        {title}
      </h2>
      <div className="reveal">{children}</div>
    </section>
  );
}
