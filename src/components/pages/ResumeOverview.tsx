import { SectionHeading } from "@/components/ui/SectionHeading";
import { SplitSection } from "@/components/ui/SplitSection";
import { Timeline } from "@/components/ui/Timeline";
import { resumePageText } from "@/content/pages/resume";
import { profile } from "@/content/profile";
import * as siteResume from "@/content/resume";
import { formatPartialDate } from "@/lib/formatPartialDate";
import { formatPeriod } from "@/lib/formatPeriod";
import { localize, type Locale } from "@/lib/i18n";
import type {
  Certification,
  Education,
  Experience,
  SpokenLanguage,
} from "@/types/content";

type Resume = {
  education: Education[];
  experience: Experience[];
  certifications: Certification[];
  spokenLanguages: SpokenLanguage[];
};

type ResumeOverviewProps = { locale: Locale; title: string; resume?: Resume };

/** Joins the details that exist, e.g. "Continente · Christmas season". */
const joinDetails = (...details: (string | undefined)[]) =>
  details.filter(Boolean).join(" · ");

export function ResumeOverview({
  locale,
  title,
  resume = siteResume,
}: ResumeOverviewProps) {
  const text = localize(resumePageText, locale);
  const { name, title: profession, summary } = localize(profile, locale);
  const { education, experience, certifications, spokenLanguages } = localize(
    resume,
    locale,
  );

  const educationItems = education.map((item) => ({
    ...item,
    subtitle: joinDetails(item.institution, item.location),
    period: formatPeriod(item.period, locale),
  }));

  const getExperienceItems = (kind: Experience["kind"]) =>
    experience
      .filter((item) => item.kind === kind)
      .map(({ id, organisation, context, role, period, description }) => ({
        id,
        title: role ?? organisation,
        subtitle: joinDetails(role && organisation, context),
        period: formatPeriod(period, locale),
        description,
      }));

  const timelines = [
    { id: "education", items: educationItems },
    { id: "professional", items: getExperienceItems("professional") },
    { id: "academic", items: getExperienceItems("academic") },
    { id: "volunteer", items: getExperienceItems("volunteer") },
  ] as const;

  return (
    <div className="page-container space-y-space-xl page-section print:space-y-space-lg">
      <SectionHeading
        level={1}
        label={name}
        title={title}
        description={profession}
      />

      <SplitSection id="summary" title={text.summary}>
        <p className="max-w-prose text-body-lg">{summary}</p>
      </SplitSection>

      {timelines
        .filter(({ items }) => items.length > 0)
        .map(({ id, items }) => (
          <SplitSection key={id} id={id} title={text[id]}>
            <Timeline items={[...items]} />
          </SplitSection>
        ))}

      {certifications.length > 0 && (
        <SplitSection id="certifications" title={text.certifications}>
          <ul className="space-y-space-md">
            {certifications.map((item) => (
              <li key={item.id}>
                <h3 className="text-headline-sm">
                  {item.url ? (
                    <a href={item.url} className="underline underline-offset-4">
                      {item.title}
                    </a>
                  ) : (
                    item.title
                  )}
                </h3>
                <p className="text-text-muted">
                  {joinDetails(
                    item.issuer,
                    formatPartialDate(item.date, locale),
                  )}
                </p>
              </li>
            ))}
          </ul>
        </SplitSection>
      )}

      {spokenLanguages.length > 0 && (
        <SplitSection id="languages" title={text.spokenLanguages}>
          <dl className="space-y-space-sm">
            {spokenLanguages.map((language) => (
              <div
                key={language.name}
                className="flex max-w-prose justify-between gap-space-md"
              >
                <dt>{language.name}</dt>
                <dd className="text-text-muted">{language.level}</dd>
              </div>
            ))}
          </dl>
        </SplitSection>
      )}
    </div>
  );
}
