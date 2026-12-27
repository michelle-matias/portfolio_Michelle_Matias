import { render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import HomePage from "@/app/[locale]/page";
import { projects } from "@/content/projects";
import { profile } from "@/content/profile";

const pagePaths = [
  "",
  "/about",
  "/contact",
  "/projects",
  "/resume",
  "/skills",
  ...projects.map(({ slug }) => `/projects/${slug}`),
];

const renderHome = async (locale: "en" | "pt") =>
  render(
    await HomePage({
      params: Promise.resolve({ locale }),
      searchParams: Promise.resolve({}),
    }),
  );

describe("Home page", () => {
  afterEach(() => vi.unstubAllEnvs());

  it("shows its sections in the order of the design", async () => {
    vi.stubEnv("ANTHROPIC_API_KEY", "placeholder");
    await renderHome("en");

    expect(
      screen
        .getAllByRole("heading", { level: 2 })
        .map((heading) => heading.textContent),
    ).toEqual([
      "Technologies I'm learning",
      "Featured projects",
      "Start with a plan, finish with a review.",
      "Ask about Michelle",
      "Looking for an intern who loves to learn?",
    ]);
  });

  it.each(["en", "pt"] as const)(
    "links only to pages that exist, in the same language, in %s",
    async (locale) => {
      await renderHome(locale);

      const allowed = [
        ...pagePaths.map((path) => `/${locale}${path}`),
        profile.links.github,
        profile.links.linkedin,
        `mailto:${profile.links.email}`,
      ];
      for (const link of screen.getAllByRole("link"))
        expect(allowed).toContain(link.getAttribute("href"));
    },
  );
});
