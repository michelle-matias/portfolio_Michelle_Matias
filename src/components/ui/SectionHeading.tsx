import type { ReactNode } from "react";
import { joinClasses } from "@/lib/joinClasses";

type SectionHeadingProps = {
  title: ReactNode;
  /** Short text above the title. */
  label?: string;
  description?: ReactNode;
  /** Use 1 once per page, for the page title. */
  level?: 1 | 2 | 3;
  /** Id of the title, so that a section can use `aria-labelledby`. */
  id?: string;
  className?: string;
};

export function SectionHeading({
  title,
  label,
  description,
  level = 2,
  id,
  className,
}: SectionHeadingProps) {
  const Heading = `h${level}` as const;

  return (
    <div className={joinClasses("max-w-prose", className)}>
      {label && (
        <p className="mb-space-sm flex items-center gap-3 font-mono text-code-lg text-accent">
          {label}
          <span aria-hidden="true" className="h-px w-8 bg-decorative" />
        </p>
      )}
      <Heading id={id}>{title}</Heading>
      {description && (
        <p className="mt-space-md text-body-lg text-text-muted">
          {description}
        </p>
      )}
    </div>
  );
}
