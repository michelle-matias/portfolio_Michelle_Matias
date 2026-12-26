import type { Project } from "@/types/content";

/** Sample data for tests only. Never import it from `src/`. */
export function createProject(overrides: Partial<Project> = {}): Project {
  return {
    slug: "sample",
    title: "Sample project",
    category: "Sample category",
    date: "2025-10",
    description: "Sample description.",
    technologies: ["HTML", "CSS"],
    featured: false,
    cover: { src: "/sample.png", alt: "Sample cover", width: 800, height: 600 },
    caseStudy: {
      overview: "Sample overview.",
      objectives: [],
      functionalities: [],
      contributions: [],
      challenges: [],
      learnings: [],
      screenshots: [],
    },
    ...overrides,
  };
}
