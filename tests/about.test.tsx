import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { AboutIntroduction } from "@/components/pages/AboutIntroduction";
import { AboutStory } from "@/components/pages/AboutStory";
import { aboutStoryText } from "@/content/pages/about";
import { profile } from "@/content/profile";

describe("AboutIntroduction", () => {
  it.each([
    ["en", "At a glance", "Polytechnic Institute of Tomar"],
    ["pt", "Em resumo", "Instituto Politécnico de Tomar"],
  ] as const)(
    "shows the current studies from the résumé in %s",
    (locale, label, institution) => {
      render(<AboutIntroduction locale={locale} />);
      const highlights = screen.getByRole("list", { name: label });
      expect(within(highlights).getByText(institution)).toBeInTheDocument();
    },
  );

  it("shows the photo with its description once there is one", () => {
    const { rerender } = render(
      <AboutIntroduction
        locale="en"
        profile={{ ...profile, photo: undefined }}
      />,
    );
    expect(screen.queryByRole("img")).not.toBeInTheDocument();

    rerender(
      <AboutIntroduction
        locale="en"
        profile={{
          ...profile,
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
  });
});

describe("AboutStory", () => {
  const sections = () =>
    screen.getAllByRole("heading", { level: 2 }).map((h) => h.textContent);

  it("hides the sections without content", () => {
    render(
      <AboutStory
        locale="en"
        content={{ ...aboutStoryText, interests: [], ambitions: [] }}
      />,
    );
    expect(sections()).toEqual([
      "Academic journey",
      "Professional background",
      "What I value",
      "Would you like to know more?",
    ]);
  });

  it("shows interests and ambitions once they are provided", () => {
    const sample = { en: "Sample", pt: "Exemplo" };
    render(
      <AboutStory
        locale="pt"
        content={{
          ...aboutStoryText,
          interests: [{ title: sample, description: sample }],
          ambitions: [sample],
        }}
      />,
    );
    expect(sections()).toEqual([
      "Percurso académico",
      "Percurso profissional",
      "O que valorizo",
      "Fora do trabalho",
      "Para onde vou",
      "Quer saber mais?",
    ]);
  });

  it("takes the journey from the résumé and closes with two links", () => {
    render(<AboutStory locale="en" />);
    expect(screen.getByText("2019 – 2021")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Get in touch" })).toHaveAttribute(
      "href",
      "/en/contact",
    );
    expect(screen.getByRole("link", { name: "View Résumé" })).toHaveAttribute(
      "href",
      "/en/resume",
    );
  });
});
