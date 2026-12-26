import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { TagList } from "@/components/ui/Tag";
import { homeTechnologiesText } from "@/content/pages/homeTechnologies";
import { skills as siteSkills } from "@/content/skills";
import { addLocale, localize, type Locale } from "@/lib/i18n";
import type { Skill } from "@/types/content";

/** Tools and soft skills are left to the Skills page, to keep this short. */
const previewCategories: Skill["category"][] = [
  "language",
  "framework",
  "database",
];

type HomeTechnologiesProps = { locale: Locale; skills?: Skill[] };

export function HomeTechnologies({
  locale,
  skills = siteSkills,
}: HomeTechnologiesProps) {
  const text = localize(homeTechnologiesText, locale);
  const technologies = localize(skills, locale)
    .filter(({ category }) => previewCategories.includes(category))
    .map(({ name }) => name);
  if (technologies.length === 0) return null;

  return (
    <section
      aria-labelledby="technologies"
      className="border-y bg-surface-soft py-space-lg"
    >
      <div className="page-container">
        <div className="mb-space-sm flex flex-wrap items-center justify-between gap-x-space-md">
          <h2 id="technologies" className="font-mono text-code-lg text-accent">
            {text.title}
          </h2>
          <Link
            href={addLocale("/skills", locale)}
            className="inline-flex items-center gap-2 py-2 font-mono text-code-lg text-accent underline decoration-decorative underline-offset-4 enabled-hover:decoration-current"
          >
            {text.link}
            <ArrowRight aria-hidden="true" className="size-4" />
          </Link>
        </div>
        <TagList label={text.title} tags={technologies} />
      </div>
    </section>
  );
}
