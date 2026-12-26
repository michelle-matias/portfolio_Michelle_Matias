import type { TimelineItem } from "@/components/ui/Timeline";
import type { Education, Experience } from "@/types/content";
import { formatPeriod } from "./formatPeriod";
import { localize, type Locale } from "./i18n";
import { joinDetails } from "./joinDetails";

export function getEducationItems(
  education: Education[],
  locale: Locale,
): TimelineItem[] {
  return localize(education, locale).map(
    ({ id, title, institution, location, period, description }) => ({
      id,
      title,
      subtitle: joinDetails(institution, location),
      period: formatPeriod(period, locale),
      description,
    }),
  );
}

/** Uses the organisation as the title when the résumé states no role. */
export function getExperienceItems(
  experience: Experience[],
  kind: Experience["kind"],
  locale: Locale,
): TimelineItem[] {
  return localize(experience, locale)
    .filter((item) => item.kind === kind)
    .map(({ id, organisation, context, role, period, description }) => ({
      id,
      title: role ?? organisation,
      subtitle: joinDetails(role && organisation, context),
      period: formatPeriod(period, locale),
      description,
    }));
}
