import type { LucideIcon } from "lucide-react";
import Link from "next/link";
import { Card } from "@/components/ui/Card";
import { TagList } from "@/components/ui/Tag";
import { addLocale, localize, type Locale } from "@/lib/i18n";
import { getProjectsUsing } from "@/lib/projects";
import type { Project } from "@/types/content";

type SkillGroupCardProps = {
  locale: Locale;
  title: string;
  icon: LucideIcon;
  skills: string[];
  /** Heading above the projects that use these skills. */
  usedInLabel: string;
  projects: Project[];
};

export function SkillGroupCard({
  locale,
  title,
  icon: Icon,
  skills,
  usedInLabel,
  projects,
}: SkillGroupCardProps) {
  const usedSkills = skills
    .map((skill) => ({ skill, usedIn: getProjectsUsing(skill, projects) }))
    .filter(({ usedIn }) => usedIn.length > 0);

  return (
    <Card as="li" className="reveal">
      <div className="flex items-start justify-between gap-space-md">
        <h3 className="min-w-0 text-headline-sm">{title}</h3>
        <span className="shrink-0 rounded-full bg-surface-strong p-3 text-accent">
          <Icon aria-hidden="true" className="size-5" />
        </span>
      </div>
      <div className="mt-space-md">
        <TagList label={title} tags={skills} />
      </div>
      {usedSkills.length > 0 && (
        <div className="mt-space-md rounded bg-surface-soft p-space-md">
          <h4 className="font-mono text-code-lg text-accent">{usedInLabel}</h4>
          <dl className="mt-space-sm space-y-space-xs text-body-sm">
            {usedSkills.map(({ skill, usedIn }) => (
              <div key={skill} className="flex flex-wrap gap-x-space-sm">
                <dt className="text-text-muted">{skill}</dt>
                {usedIn.map(({ slug, title: projectTitle }) => (
                  <dd key={slug}>
                    <Link
                      href={addLocale(`/projects/${slug}`, locale)}
                      className="text-accent underline underline-offset-4"
                    >
                      {localize(projectTitle, locale)}
                    </Link>
                  </dd>
                ))}
              </div>
            ))}
          </dl>
        </div>
      )}
    </Card>
  );
}
