import type { Period } from "@/types/content";
import { formatPartialDate } from "./formatPartialDate";
import type { Locale } from "./i18n";

const present: Record<Locale, string> = { en: "Present", pt: "Presente" };

/** Formats a period such as "2019 – 2021" or "Oct 2025 – Present". */
export function formatPeriod({ start, end }: Period, locale: Locale) {
  const formattedEnd =
    end === "present" ? present[locale] : formatPartialDate(end, locale);

  return `${formatPartialDate(start, locale)} – ${formattedEnd}`;
}
