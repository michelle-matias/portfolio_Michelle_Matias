import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import CaseStudyPage from "@/app/[locale]/projects/[slug]/page";
import { CaseStudy } from "@/components/pages/CaseStudy";
import { getNeighbouringProjects } from "@/lib/projects";
import { createProject } from "./fixtures/project";

const sample = (text: string) => ({ en: text, pt: `${text} (pt)` });
const minimal = createProject({
  slug: "middle",
  title: "Middle",
  date: "2025",
});
const projects = [
  createProject({ slug: "old", title: "Old", date: "2024" }),
  minimal,
  createProject({ slug: "new", title: "New", date: "2026" }),
];

describe("getNeighbouringProjects", () => {
  const neighbours = (slug: string) => {
    const { previous, next } = getNeighbouringProjects(slug, projects);
    return [previous?.slug, next?.slug];
  };

  it("follows the order of the Projects page", () => {
    expect(neighbours("new")).toEqual([undefined, "middle"]);
    expect(neighbours("middle")).toEqual(["new", "old"]);
    expect(neighbours("old")).toEqual(["middle", undefined]);
    expect(neighbours("unknown")).toEqual([undefined, undefined]);
  });
});

describe("CaseStudy", () => {
  const sections = () =>
    screen.getAllByRole("heading", { level: 2 }).map((h) => h.textContent);

  it("leaves out the sections and links without content", () => {
    render(<CaseStudy locale="en" project={minimal} projects={[minimal]} />);
    expect(
      screen.getByRole("heading", { level: 1, name: "Middle" }),
    ).toBeInTheDocument();
    expect(sections()).toEqual(["Overview"]);
    expect(screen.getAllByRole("link").map((l) => l.textContent)).toEqual([
      "All projects",
    ]);
  });

  it("shows every section in Portuguese once it has content", () => {
    const project = createProject({
      repositoryUrl: "https://example.com/code",
      caseStudy: {
        overview: sample("Overview text"),
        objectives: [sample("Objective")],
        functionalities: [sample("Feature")],
        contributions: [sample("Contribution")],
        implementation: sample("Implementation"),
        challenges: [
          { challenge: sample("Challenge"), solution: sample("Answer") },
        ],
        learnings: [sample("Learning")],
        screenshots: [],
      },
    });
    render(<CaseStudy locale="pt" project={project} projects={[project]} />);
    expect(sections()).toEqual([
      "Visão geral",
      "Objetivos",
      "Funcionalidades principais",
      "O meu contributo",
      "Como funciona",
      "Desafios e soluções",
      "O que aprendi",
    ]);
    expect(screen.getByText("Answer (pt)")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Código-fonte" })).toHaveAttribute(
      "href",
      "https://example.com/code",
    );
  });

  it("links to the previous and next projects", () => {
    render(<CaseStudy locale="en" project={minimal} projects={projects} />);
    const nav = within(
      screen.getByRole("navigation", { name: "Other projects" }),
    );
    expect(
      nav.getByRole("link", { name: /Previous project.*New/ }),
    ).toHaveAttribute("href", "/en/projects/new");
    expect(
      nav.getByRole("link", { name: /Next project.*Old/ }),
    ).toHaveAttribute("href", "/en/projects/old");
  });
});

describe("case study page", () => {
  it("does not exist for an unknown project", async () => {
    await expect(
      CaseStudyPage({
        params: Promise.resolve({ locale: "en", slug: "unknown" }),
        searchParams: Promise.resolve({}),
      }),
    ).rejects.toThrow("NEXT_HTTP_ERROR_FALLBACK;404");
  });
});
