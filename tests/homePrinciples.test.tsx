import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { HomePrinciples } from "@/components/pages/HomePrinciples";

describe("HomePrinciples", () => {
  it.each([
    ["en", "Start with a plan, finish with a review.", "A second opinion"],
    [
      "pt",
      "Começar com um plano, acabar com uma revisão.",
      "Uma segunda opinião",
    ],
  ] as const)(
    "names the section and highlights one principle in %s",
    (locale, title, highlight) => {
      render(<HomePrinciples locale={locale} />);

      const section = screen.getByRole("region", { name: title });
      expect(
        within(section).getByRole("heading", { level: 3, name: highlight }),
      ).toBeInTheDocument();
    },
  );
});
