import { fireEvent, render, screen, within } from "@testing-library/react";
import { beforeEach, describe, expect, it } from "vitest";
import { CaseStudy } from "@/components/pages/CaseStudy";
import { createProject } from "./fixtures/project";

beforeEach(() => {
  // jsdom does not implement modal dialogs.
  HTMLDialogElement.prototype.showModal = function () {
    this.setAttribute("open", "");
  };
  HTMLDialogElement.prototype.close = function () {
    this.removeAttribute("open");
    this.dispatchEvent(new Event("close"));
  };
});

const createScreenshot = (name: string) => ({
  src: `/${name}.png`,
  alt: { en: `The ${name} screen`, pt: `O ecrã ${name}` },
  width: 1200,
  height: 900,
  caption: { en: `Caption of ${name}`, pt: `Legenda de ${name}` },
});

function renderGallery(locale: "en" | "pt" = "en") {
  const project = createProject();
  project.caseStudy.screenshots = [
    createScreenshot("first"),
    createScreenshot("second"),
  ];
  render(<CaseStudy locale={locale} project={project} projects={[project]} />);
}

describe("screenshot gallery", () => {
  it("describes and captions every image", () => {
    renderGallery("pt");
    expect(
      screen.getByRole("heading", { level: 2, name: "Capturas de ecrã" }),
    ).toBeInTheDocument();
    for (const name of ["first", "second"]) {
      expect(
        screen.getByRole("button", {
          name: new RegExp(`Ampliar imagem:\\s*O ecrã ${name}`),
        }),
      ).toBeInTheDocument();
      expect(screen.getByText(`Legenda de ${name}`)).toBeInTheDocument();
    }
  });

  it("enlarges an image and returns to it when closed", () => {
    renderGallery();
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();

    const opener = screen.getByRole("button", {
      name: /Enlarge image:\s*The second screen/,
    });
    fireEvent.click(opener);
    const dialog = screen.getByRole("dialog", { name: "The second screen" });
    expect(
      within(dialog).getByRole("img", { name: "The second screen" }),
    ).toBeInTheDocument();

    fireEvent.click(
      within(dialog).getByRole("button", { name: "Close image" }),
    );
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(opener).toHaveFocus();
  });

  it("closes when the visitor clicks outside the image", () => {
    renderGallery();
    fireEvent.click(screen.getByRole("button", { name: /first/ }));

    const dialog = screen.getByRole("dialog");
    fireEvent.click(within(dialog).getByRole("img"));
    expect(dialog).toBeInTheDocument();

    fireEvent.click(dialog);
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });
});
