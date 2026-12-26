"use client";

import { usePathname } from "next/navigation";
import { Button, ButtonLink } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { statusPageText } from "@/content/pages/status";
import { addLocale, getPathLocale, localize } from "@/lib/i18n";

type StatusPageProps = {
  status: "notFound" | "error";
  /** Shows a button that tries to load the page again. */
  onRetry?: () => void;
};

/**
 * Shown instead of a page that is missing or failed. Next.js passes no
 * parameters to these files, so the language comes from the address.
 */
export function StatusPage({ status, onRetry }: StatusPageProps) {
  const locale = getPathLocale(usePathname());
  const text = localize(statusPageText, locale);
  const { label, title, description } = text[status];

  return (
    <div className="page-container page-section">
      <div className="rounded-lg border bg-panel p-space-lg lg:p-space-xl">
        <SectionHeading
          level={1}
          label={label}
          title={title}
          description={description}
        />
        <div className="mt-space-lg flex flex-wrap gap-space-sm">
          {onRetry && <Button onClick={onRetry}>{text.error.retry}</Button>}
          <ButtonLink
            href={addLocale("/", locale)}
            variant={onRetry ? "secondary" : "primary"}
          >
            {text.home}
          </ButtonLink>
          <ButtonLink href={addLocale("/projects", locale)} variant="secondary">
            {text.projects}
          </ButtonLink>
        </div>
      </div>
    </div>
  );
}
