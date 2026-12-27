import { Code, GraduationCap } from "lucide-react";
import { aboutPageText } from "@/content/pages/about";
import { profile as siteProfile } from "@/content/profile";
import { education } from "@/content/resume";
import { localize, type Locale } from "@/lib/i18n";
import type { Profile } from "@/types/content";
import { Portrait } from "./Portrait";

type AboutIntroductionProps = { locale: Locale; profile?: Profile };

export function AboutIntroduction({
  locale,
  profile = siteProfile,
}: AboutIntroductionProps) {
  const text = localize(aboutPageText, locale);
  const { name, photo } = localize(profile, locale);
  const currentStudies = localize(education, locale).find(
    ({ period }) => period.end === "present",
  );

  const highlights = [
    currentStudies && {
      icon: GraduationCap,
      title: text.studyTitle,
      value: currentStudies.title,
      detail: currentStudies.institution,
    },
    { icon: Code, title: text.focusTitle, value: text.focus },
  ].filter((highlight) => highlight !== undefined);

  return (
    <div className="page-container page-section">
      <p className="mb-space-sm flex items-center gap-3 font-mono text-code-lg text-accent">
        {text.label}
        <span aria-hidden="true" className="h-px w-8 bg-decorative" />
      </p>
      <h1>
        {text.title} <em className="text-accent">{text.titleEmphasis}</em>
      </h1>

      <div className="mt-space-xl grid grid-cols-1 items-start gap-space-xl lg:grid-cols-[5fr_7fr]">
        <div className="mx-auto w-full max-w-96">
          <Portrait name={name} photo={photo} />
          <figure className="relative mx-space-md -mt-space-xl rounded-md border glass p-space-md shadow-raised">
            <blockquote className="font-display text-headline-sm italic">
              <p>“{text.quote}”</p>
            </blockquote>
            <figcaption className="mt-space-sm font-mono text-code-sm text-text-muted">
              {name}
            </figcaption>
          </figure>
        </div>

        <div>
          <div className="max-w-prose space-y-space-md text-body-lg">
            {text.story.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <ul
            aria-label={text.highlightsLabel}
            className="mt-space-xl grid grid-cols-1 gap-gutter md:grid-cols-2"
          >
            {highlights.map(({ icon: Icon, title, value, detail }) => (
              <li
                key={title}
                className="rounded-md border bg-surface-soft p-space-md"
              >
                <p className="flex items-center gap-2 font-mono text-code-lg text-accent">
                  <Icon aria-hidden="true" className="size-5 shrink-0" />
                  {title}
                </p>
                <p className="mt-space-sm font-display text-headline-sm">
                  {value}
                </p>
                {detail && (
                  <p className="mt-space-xs text-text-muted">{detail}</p>
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
