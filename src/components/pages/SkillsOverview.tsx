import { ArrowRight, Code, Database, Layers, Wrench } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { skillsPageText } from "@/content/pages/skills";
import { projects as siteProjects } from "@/content/projects";
import { skills as siteSkills } from "@/content/skills";
import { addLocale, localize, type Locale } from "@/lib/i18n";
import type { Project, Skill } from "@/types/content";
import { SkillGroupCard } from "./SkillGroupCard";

const technicalGroups = [
  { category: "language", icon: Code },
  { category: "framework", icon: Layers },
  { category: "database", icon: Database },
  { category: "tool", icon: Wrench },
] as const;

type SkillsOverviewProps = {
  locale: Locale;
  title: string;
  skills?: Skill[];
  projects?: Project[];
};

export function SkillsOverview({
  locale,
  title,
  skills = siteSkills,
  projects = siteProjects,
}: SkillsOverviewProps) {
  const text = localize(skillsPageText, locale);
  const localizedSkills = localize(skills, locale);
  const getNames = (category: Skill["category"]) =>
    localizedSkills
      .filter((skill) => skill.category === category)
      .map((skill) => skill.name);

  const groups = technicalGroups
    .map((group) => ({ ...group, names: getNames(group.category) }))
    .filter(({ names }) => names.length > 0);
  const softSkills = getNames("soft");

  return (
    <div className="page-container space-y-space-xl page-section">
      <SectionHeading
        level={1}
        label={text.label}
        title={title}
        description={text.introduction}
      />

      {groups.length > 0 && (
        <section aria-labelledby="technical-skills">
          <h2 id="technical-skills" className="sr-only">
            {text.technicalTitle}
          </h2>
          <ul className="grid grid-cols-1 gap-gutter md:grid-cols-2">
            {groups.map(({ category, icon, names }) => (
              <SkillGroupCard
                key={category}
                locale={locale}
                title={text.groups[category]}
                icon={icon}
                skills={names}
                usedInLabel={text.usedIn}
                projects={projects}
              />
            ))}
          </ul>
        </section>
      )}

      {softSkills.length > 0 && (
        <section aria-labelledby="soft-skills">
          <SectionHeading
            id="soft-skills"
            label={text.softLabel}
            title={text.softTitle}
          />
          <ol className="mt-space-lg flex flex-wrap gap-gutter">
            {softSkills.map((skill, index) => (
              <Card as="li" key={skill} className="grow basis-72">
                <p
                  aria-hidden="true"
                  className="font-mono text-code-lg text-accent"
                >
                  {String(index + 1).padStart(2, "0")}
                </p>
                <p className="mt-space-sm text-body-lg">{skill}</p>
              </Card>
            ))}
          </ol>
        </section>
      )}

      <section
        aria-labelledby="continuous-learning"
        className="rounded-lg border bg-panel p-space-lg lg:p-space-xl"
      >
        <SectionHeading
          id="continuous-learning"
          label={text.learningLabel}
          title={text.learningTitle}
        />
        <ButtonLink href={addLocale("/resume", locale)} className="mt-space-lg">
          {text.learningLink}
          <ArrowRight aria-hidden="true" className="size-4" />
        </ButtonLink>
      </section>
    </div>
  );
}
