import { FileText, Mail } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { SplitSection } from "@/components/ui/SplitSection";
import { Timeline } from "@/components/ui/Timeline";
import { aboutStoryText } from "@/content/pages/about";
import { education, experience } from "@/content/resume";
import { getEducationItems, getExperienceItems } from "@/lib/getTimelineItems";
import { addLocale, localize, type Locale } from "@/lib/i18n";

type AboutStoryProps = { locale: Locale; content?: typeof aboutStoryText };

/** The rest of the About page. Sections without content are hidden. */
export function AboutStory({
  locale,
  content = aboutStoryText,
}: AboutStoryProps) {
  const text = localize(content, locale);
  const timelines = [
    {
      id: "academic-journey",
      title: text.education,
      items: getEducationItems(education, locale),
    },
    {
      id: "professional-background",
      title: text.professional,
      items: getExperienceItems(experience, "professional", locale),
    },
  ].filter(({ items }) => items.length > 0);
  const cardSections = [
    { id: "values", title: text.valuesTitle, items: text.values },
    { id: "interests", title: text.interestsTitle, items: text.interests },
  ].filter(({ items }) => items.length > 0);

  return (
    <div className="page-container space-y-space-xl pb-(--section-padding)">
      {timelines.map(({ id, title, items }) => (
        <SplitSection key={id} id={id} title={title}>
          <Timeline items={items} />
        </SplitSection>
      ))}

      {cardSections.map(({ id, title, items }) => (
        <SplitSection key={id} id={id} title={title}>
          <ul className="flex flex-wrap gap-gutter">
            {items.map((item) => (
              <Card as="li" key={item.title} className="grow basis-64">
                <h3 className="text-headline-sm">{item.title}</h3>
                <p className="mt-space-sm text-text-muted">
                  {item.description}
                </p>
              </Card>
            ))}
          </ul>
        </SplitSection>
      ))}

      {text.ambitions.length > 0 && (
        <SplitSection id="ambitions" title={text.ambitionsTitle}>
          <div className="max-w-prose space-y-space-md text-body-lg">
            {text.ambitions.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </SplitSection>
      )}

      <section
        aria-labelledby="know-more"
        className="flex flex-wrap items-center justify-between gap-space-lg rounded-lg border bg-panel p-space-lg lg:p-space-xl"
      >
        <h2 id="know-more">{text.closingTitle}</h2>
        <div className="flex flex-wrap gap-space-sm">
          <ButtonLink href={addLocale("/contact", locale)}>
            <Mail aria-hidden="true" className="size-4" />
            {text.contactLink}
          </ButtonLink>
          <ButtonLink href={addLocale("/resume", locale)} variant="secondary">
            <FileText aria-hidden="true" className="size-4" />
            {text.resumeLink}
          </ButtonLink>
        </div>
      </section>
    </div>
  );
}
