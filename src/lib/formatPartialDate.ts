import { languageTags, type Locale } from "@/lib/i18n";
import type { PartialDate } from "@/types/content";

/** Formats `2025` as "2025" and `2025-10` as "Oct 2025". */
export function formatPartialDate(date: PartialDate, locale: Locale) {
  const [year, month] = date.split("-");
  if (!month) return year;

  return new Intl.DateTimeFormat(languageTags[locale], {
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(Date.UTC(Number(year), Number(month) - 1)));
}
