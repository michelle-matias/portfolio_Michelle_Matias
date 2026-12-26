import { fireEvent, render, screen, within } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { ProjectGallery } from "@/components/pages/ProjectGallery";
import { filterProjects, getFilterOptions } from "@/lib/filterProjects";
import { createProject } from "./fixtures/project";

const useSearchParams = vi.hoisted(() => vi.fn());
vi.mock("next/navigation", () => ({ useSearchParams }));

beforeEach(() => {
  useSearchParams.mockReturnValue(new URLSearchParams());
});

const samples = [
  createProject({ slug: "old", title: "Old project", date: "2024" }),
  createProject({ slug: "new", title: "New project", date: "2026" }),
];

describe("ProjectGallery", () => {
  it("shows every project once, newest first", () => {
    render(<ProjectGallery locale="en" title="Projects" projects={samples} />);
    const list = screen.getByRole("list", { name: "Projects" });
    expect(
      within(list)
        .getAllByRole("heading", { level: 2 })
        .map((heading) => heading.textContent),
    ).toEqual(["New project", "Old project"]);
  });

  it("explains why there are no projects and links to GitHub", () => {
    render(<ProjectGallery locale="pt" title="Projetos" projects={[]} />);
    expect(screen.queryByRole("article")).not.toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: "Visitar o meu GitHub" }),
    ).toHaveAttribute("href", expect.stringContaining("https://github.com/"));
  });
});

const recipes = createProject({
  slug: "recipes",
  title: { en: "Recipe book", pt: "Livro de culinária" },
  category: { en: "Mobile", pt: "Telemóvel" },
  technologies: ["React", "SQL"],
});
const planner = createProject({
  slug: "planner",
  title: "Planner",
  category: { en: "Web", pt: "Web" },
  technologies: ["HTML", "SQL"],
});

describe("filterProjects", () => {
  const filter = (
    changes: Partial<Parameters<typeof filterProjects>[1]>,
    locale: "en" | "pt" = "en",
  ) =>
    filterProjects(
      [recipes, planner],
      { search: "", category: "", technology: "", ...changes },
      locale,
    ).map(({ slug }) => slug);

  it("searches titles, descriptions and technologies in one language", () => {
    expect(filter({})).toEqual(["recipes", "planner"]);
    expect(filter({ search: "recipe" })).toEqual(["recipes"]);
    expect(filter({ search: "recipe" }, "pt")).toEqual([]);
    expect(filter({ search: "sample description" })).toHaveLength(2);
    expect(filter({ search: "html" })).toEqual(["planner"]);
  });

  it("ignores capitals and accents and needs every word", () => {
    expect(filter({ search: " CULINARIA  sql " }, "pt")).toEqual(["recipes"]);
    expect(filter({ search: "culinária html" }, "pt")).toEqual([]);
  });

  it("combines the search with category and technology", () => {
    expect(filter({ technology: "SQL" })).toHaveLength(2);
    expect(filter({ technology: "SQL", category: "Web" })).toEqual(["planner"]);
    expect(filter({ category: "Web", search: "recipe" })).toEqual([]);
  });
});

describe("getFilterOptions", () => {
  it("lists what the projects use, once each", () => {
    expect(getFilterOptions([recipes, planner], "pt")).toEqual({
      categories: [
        { value: "Mobile", label: "Telemóvel" },
        { value: "Web", label: "Web" },
      ],
      technologies: ["HTML", "React", "SQL"].map((name) => ({
        value: name,
        label: name,
      })),
    });
  });
});

describe("project filters", () => {
  const renderGallery = (address = "") => {
    window.history.replaceState(null, "", `/?${address}`);
    useSearchParams.mockReturnValue(new URLSearchParams(address));
    render(
      <ProjectGallery
        locale="en"
        title="Projects"
        projects={[recipes, planner]}
      />,
    );
  };

  it("reads the filters from the address and announces the result", () => {
    renderGallery("technology=SQL&category=Web");
    expect(screen.getAllByRole("article")).toHaveLength(1);
    expect(screen.getByRole("status")).toHaveTextContent(
      "Projects shown: 1 of 2",
    );
    const categories = screen.getByRole("group", { name: "Category" });
    expect(
      within(categories).getByRole("button", { pressed: true }),
    ).toHaveTextContent("Web");
  });

  it("writes the filters to the address and keeps the others", () => {
    renderGallery("technology=SQL");
    fireEvent.change(screen.getByRole("searchbox"), {
      target: { value: "plan" },
    });
    expect(window.location.search).toBe("?technology=SQL&search=plan");
  });

  it("offers a way out when nothing matches", () => {
    renderGallery("search=nothing");
    expect(
      screen.getByText("No project matches these filters."),
    ).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Clear filters" }));
    expect(window.location.search).toBe("");
    expect(screen.getByRole("searchbox")).toHaveFocus();
  });

  it("needs more than one project", () => {
    render(
      <ProjectGallery locale="en" title="Projects" projects={[recipes]} />,
    );
    expect(screen.queryByRole("searchbox")).not.toBeInTheDocument();
    expect(screen.getAllByRole("article")).toHaveLength(1);
  });
});
