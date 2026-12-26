import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { AboutIntroduction } from "@/components/pages/AboutIntroduction";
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
