import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { HomeHero } from "@/components/pages/HomeHero";
import { profile } from "@/content/profile";

describe("HomeHero", () => {
  it.each([
    ["en", "Explore My Projects", "View Résumé"],
    ["pt", "Explorar os meus projetos", "Ver currículo"],
  ] as const)("links to the main pages in %s", (locale, projects, resume) => {
    render(<HomeHero locale={locale} />);
    expect(screen.getByRole("link", { name: projects })).toHaveAttribute(
      "href",
      `/${locale}/projects`,
    );
    expect(screen.getByRole("link", { name: resume })).toHaveAttribute(
      "href",
      `/${locale}/resume`,
    );
  });

  it("shows only the professional links that exist", () => {
    render(
      <HomeHero
        locale="en"
        profile={{ ...profile, links: { linkedin: "https://example.com/in" } }}
      />,
    );
    const list = screen.getByRole("list", { name: "Professional links" });
    expect(within(list).getAllByRole("link")).toHaveLength(1);
    expect(
      within(list).getByRole("link", { name: "LinkedIn" }),
    ).toHaveAttribute("href", "https://example.com/in");
  });

  it("shows the photo and availability only once they are provided", () => {
    const { rerender } = render(
      <HomeHero
        locale="en"
        profile={{ ...profile, photo: undefined, availability: undefined }}
      />,
    );
    expect(screen.queryByRole("img")).not.toBeInTheDocument();
    expect(screen.queryByText("Sample status")).not.toBeInTheDocument();

    rerender(
      <HomeHero
        locale="en"
        profile={{
          ...profile,
          availability: { en: "Sample status", pt: "Estado de exemplo" },
          photo: {
            src: "/sample.jpg",
            alt: { en: "Sample portrait", pt: "Retrato de exemplo" },
            width: 800,
            height: 1000,
          },
        }}
      />,
    );
    expect(
      screen.getByRole("img", { name: "Sample portrait" }),
    ).toBeInTheDocument();
    expect(screen.getByText("Sample status")).toBeInTheDocument();
  });
});
