import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { HomeTechnologies } from "@/components/pages/HomeTechnologies";
import type { Skill } from "@/types/content";

const skills: Skill[] = [
  { name: "Sample language", category: "language" },
  { name: "Sample framework", category: "framework" },
  { name: "Sample database", category: "database" },
  { name: "Sample tool", category: "tool" },
  { name: { en: "Teamwork", pt: "Trabalho em equipa" }, category: "soft" },
];

describe("HomeTechnologies", () => {
  it("previews languages, frameworks and databases only", () => {
    render(<HomeTechnologies locale="en" skills={skills} />);

    const list = screen.getByRole("list", {
      name: "Technologies I'm learning",
    });
    expect(
      within(list)
        .getAllByRole("listitem")
        .map((item) => item.textContent),
    ).toEqual(["Sample language", "Sample framework", "Sample database"]);
  });

  it.each([
    ["en", "See all my skills"],
    ["pt", "Ver todas as competências"],
  ] as const)("links to the Skills page in %s", (locale, name) => {
    render(<HomeTechnologies locale={locale} />);
    expect(screen.getByRole("link", { name })).toHaveAttribute(
      "href",
      `/${locale}/skills`,
    );
  });

  it("shows nothing without technologies", () => {
    const { container } = render(<HomeTechnologies locale="en" skills={[]} />);
    expect(container).toBeEmptyDOMElement();
  });
});
