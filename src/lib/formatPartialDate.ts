import type { PartialDate } from "@/types/content";

/** Formats `2025` as "2025" and `2025-10` as "Oct 2025". */
export function formatPartialDate(date: PartialDate, locale = "en") {
  const [year, month] = date.split("-");
  if (!month) return year;

  return new Intl.DateTimeFormat(locale, {
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(Date.UTC(Number(year), Number(month) - 1)));
}
