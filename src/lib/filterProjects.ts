import type { Project } from "@/types/content";
import { localize, type Locale } from "./i18n";

export type ProjectFilters = {
  search: string;
  /** The English category, so that it is the same in every language. */
  category: string;
  technology: string;
};

/** Ignores capitals and accents: "Culinaria" finds "culinária". */
function normalize(value: string) {
  return value
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase();
}

/** Empty filters match every project. Every search word must be found. */
export function filterProjects(
  projects: Project[],
  { search, category, technology }: ProjectFilters,
  locale: Locale,
) {
  const words = normalize(search).split(/\s+/).filter(Boolean);

  return projects.filter((project) => {
    if (category && project.category.en !== category) return false;
    if (technology && !project.technologies.includes(technology)) return false;

    const { title, description } = localize(project, locale);
    const searchable = normalize(
      [title, description, ...project.technologies].join(" "),
    );
    return words.every((word) => searchable.includes(word));
  });
}

/** Only options in use, so that none leads to an empty result by itself. */
export function getFilterOptions(projects: Project[], locale: Locale) {
  const categories = new Map(
    projects.map(({ category }) => [category.en, category[locale]]),
  );
  const technologies = new Set(
    projects.flatMap((project) => project.technologies),
  );

  return {
    categories: [...categories]
      .map(([value, label]) => ({ value, label }))
      .toSorted((a, b) => a.label.localeCompare(b.label, locale)),
    technologies: [...technologies]
      .map((name) => ({ value: name, label: name }))
      .toSorted((a, b) => a.label.localeCompare(b.label, locale)),
  };
}
