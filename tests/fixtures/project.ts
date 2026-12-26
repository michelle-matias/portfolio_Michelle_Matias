import type { Project } from "@/types/content";

/** Sample data for tests only. Never import it from `src/`. */
export function createProject(overrides: Partial<Project> = {}): Project {
  return {
    slug: "sample",
    title: "Sample project",
    category: { en: "Sample category", pt: "Categoria de exemplo" },
    date: "2025-10",
    description: { en: "Sample description.", pt: "Descrição de exemplo." },
    technologies: ["HTML", "CSS"],
    featured: false,
    cover: {
      src: "/sample.png",
      alt: { en: "Sample cover", pt: "Capa de exemplo" },
      width: 800,
      height: 600,
    },
    caseStudy: {
      overview: { en: "Sample overview.", pt: "Resumo de exemplo." },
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
