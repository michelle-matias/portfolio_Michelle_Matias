import { SectionHeading } from "@/components/ui/SectionHeading";
import { SplitSection } from "@/components/ui/SplitSection";
import { Timeline } from "@/components/ui/Timeline";
import { resumePageText } from "@/content/pages/resume";
import { profile } from "@/content/profile";
import * as siteResume from "@/content/resume";
import { formatPartialDate } from "@/lib/formatPartialDate";
import { getEducationItems, getExperienceItems } from "@/lib/getTimelineItems";
import { localize, type Locale } from "@/lib/i18n";
import { joinDetails } from "@/lib/joinDetails";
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

export function ResumeOverview({
  locale,
  title,
  resume = siteResume,
}: ResumeOverviewProps) {
  const text = localize(resumePageText, locale);
  const { name, title: profession, summary } = localize(profile, locale);
  const { certifications, spokenLanguages } = localize(resume, locale);

  const getExperience = (kind: Experience["kind"]) =>
    getExperienceItems(resume.experience, kind, locale);

  const timelines = [
    { id: "education", items: getEducationItems(resume.education, locale) },
    { id: "professional", items: getExperience("professional") },
    { id: "academic", items: getExperience("academic") },
    { id: "volunteer", items: getExperience("volunteer") },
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
            <Timeline items={items} />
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
