import { projects as allProjects } from "@/content/projects";
import type { Project } from "@/types/content";

/*
 * The list defaults to the published projects. Tests pass their own.
 */

/** Newest first. Partial dates sort correctly as text: "2025" < "2025-10". */
export function getProjects(projects: Project[] = allProjects) {
  return projects.toSorted((a, b) => b.date.localeCompare(a.date));
}

export function getProjectBySlug(
  slug: string,
  projects: Project[] = allProjects,
) {
  return projects.find((project) => project.slug === slug);
}

/** The newest projects marked as featured. */
export function getFeaturedProjects(
  limit = 2,
  projects: Project[] = allProjects,
) {
  return getProjects(projects)
    .filter((project) => project.featured)
    .slice(0, limit);
}

/** The projects that use a technology, newest first. */
export function getProjectsUsing(
  technology: string,
  projects: Project[] = allProjects,
) {
  return getProjects(projects).filter((project) =>
    project.technologies.includes(technology),
  );
}
