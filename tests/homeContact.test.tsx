import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { HomeContact } from "@/components/pages/HomeContact";
import { profile } from "@/content/profile";

describe("HomeContact", () => {
  it.each([
    ["en", "Say Hello", "Read Bio"],
    ["pt", "Dizer olá", "Ler biografia"],
  ] as const)(
    "links to the Contact and About pages in %s",
    (locale, sayHello, readBio) => {
      render(<HomeContact locale={locale} />);
      expect(screen.getByRole("link", { name: sayHello })).toHaveAttribute(
        "href",
        `/${locale}/contact`,
      );
      expect(screen.getByRole("link", { name: readBio })).toHaveAttribute(
        "href",
        `/${locale}/about`,
      );
    },
  );

  it("shows the availability only when there is one", () => {
    const availability = { en: "Sample status", pt: "Estado de exemplo" };
    const { rerender } = render(
      <HomeContact locale="en" profile={{ ...profile, availability }} />,
    );
    expect(screen.getByText("Sample status")).toBeInTheDocument();

    rerender(
      <HomeContact
        locale="en"
        profile={{ ...profile, availability: undefined }}
      />,
    );
    expect(screen.queryByText("Sample status")).not.toBeInTheDocument();
  });
});
