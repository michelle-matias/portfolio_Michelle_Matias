import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { ResumeOverview } from "@/components/pages/ResumeOverview";
import { formatPeriod } from "@/lib/formatPeriod";

const emptyResume = {
  education: [],
  experience: [],
  certifications: [],
  spokenLanguages: [],
};

describe("formatPeriod", () => {
  it("shows both dates or that it has not ended", () => {
    expect(formatPeriod({ start: "2019", end: "2021" }, "en")).toBe(
      "2019 – 2021",
    );
    expect(formatPeriod({ start: "2025-10", end: "present" }, "en")).toBe(
      "Oct 2025 – Present",
    );
    expect(formatPeriod({ start: "2025-10", end: "present" }, "pt")).toBe(
      "10/2025 – Presente",
    );
  });
});

describe("ResumeOverview", () => {
  /* The dates and roles of the owner's résumé. */
  it("shows the owner's education and experience, newest first", () => {
    render(<ResumeOverview locale="en" title="Résumé" />);
    const items = (name: string) =>
      within(screen.getByRole("region", { name }))
        .getAllByRole("listitem")
        .map((item) => item.textContent);

    expect(items("Education")).toEqual([
      expect.stringContaining("2025 – Present"),
      expect.stringContaining("2019 – 2021"),
      expect.stringContaining("2016 – 2019"),
    ]);
    expect(items("Professional experience")).toEqual([
      expect.stringMatching(/^Cashier.*Oct 2025 – Dec 2025.*Continente/),
      expect.stringMatching(/^Copa.*May 2025 – Aug 2025/),
      expect.stringMatching(/^MO.*Dec 2024 – May 2025/),
      expect.stringMatching(
        /^Head of dining room.*Oct 2023 – Aug 2024.*Restaurante Chico/,
      ),
    ]);
  });

  it("hides sections without content", () => {
    render(<ResumeOverview locale="en" title="Résumé" resume={emptyResume} />);
    expect(screen.getAllByRole("region")).toHaveLength(1);
    expect(
      screen.getByRole("region", { name: "Professional summary" }),
    ).toBeInTheDocument();
  });

  it("shows the other sections once they have content", () => {
    render(
      <ResumeOverview
        locale="pt"
        title="Currículo"
        resume={{
          ...emptyResume,
          experience: [
            {
              id: "sample",
              kind: "volunteer",
              organisation: "Sample organisation",
              period: { start: "2024", end: "2025" },
            },
          ],
          certifications: [
            {
              id: "sample",
              title: "Sample certificate",
              issuer: "Sample issuer",
              date: "2025",
              url: "https://example.com",
            },
          ],
          spokenLanguages: [
            { name: { en: "Sample", pt: "Exemplo" }, level: "B2" },
          ],
        }}
      />,
    );
    expect(
      screen.getByRole("region", { name: "Voluntariado" }),
    ).toHaveTextContent("Sample organisation");
    expect(
      screen.getByRole("link", { name: "Sample certificate" }),
    ).toHaveAttribute("href", "https://example.com");
    expect(screen.getByRole("term")).toHaveTextContent("Exemplo");
  });
});
