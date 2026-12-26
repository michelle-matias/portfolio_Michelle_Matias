import type { ReactNode } from "react";

export type TimelineItem = {
  id: string;
  title: string;
  /** For example the school or employer. */
  subtitle?: string;
  /** Already formatted for display, e.g. "2019 – 2021". */
  period: string;
  description?: ReactNode;
};

type TimelineProps = {
  items: TimelineItem[];
  /** Heading level of the titles: one below the section heading. */
  headingLevel?: 3 | 4;
};

/** Renders nothing when there are no items. */
export function Timeline({ items, headingLevel = 3 }: TimelineProps) {
  if (items.length === 0) return null;

  const Heading = `h${headingLevel}` as const;

  return (
    <ol className="space-y-space-lg border-l pl-space-lg">
      {items.map((item) => (
        <li key={item.id} className="relative break-inside-avoid">
          <span
            aria-hidden="true"
            className="absolute top-2.5 -left-space-lg size-3 -translate-x-1/2 rounded-full border-2 border-canvas bg-accent"
          />
          <div className="flex flex-col items-start gap-x-space-md gap-y-space-xs md:flex-row md:justify-between">
            <Heading className="text-headline-sm">{item.title}</Heading>
            <p className="shrink-0 rounded-full bg-surface-strong px-3 py-1 font-mono text-code-sm md:mt-1">
              {item.period}
            </p>
          </div>
          {item.subtitle && (
            <p className="mt-space-xs text-accent">{item.subtitle}</p>
          )}
          {item.description && (
            <div className="mt-space-sm max-w-prose text-text-muted">
              {item.description}
            </div>
          )}
        </li>
      ))}
    </ol>
  );
}
