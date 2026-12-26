import { render, screen } from "@testing-library/react";
import { Menu } from "lucide-react";
import { describe, expect, it } from "vitest";
import { ArchedImage } from "@/components/ui/ArchedImage";
import { Badge } from "@/components/ui/Badge";
import { Button, ButtonLink } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { CodeSnippet } from "@/components/ui/CodeSnippet";
import { IconButton } from "@/components/ui/IconButton";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TagList } from "@/components/ui/Tag";
import { Timeline } from "@/components/ui/Timeline";

describe("Button", () => {
  it("does not submit forms unless asked to", () => {
    render(<Button>Clear</Button>);
    expect(screen.getByRole("button", { name: "Clear" })).toHaveAttribute(
      "type",
      "button",
    );
  });

  it("can be disabled", () => {
    render(<Button disabled>Send</Button>);
    expect(screen.getByRole("button", { name: "Send" })).toBeDisabled();
  });
});

describe("ButtonLink", () => {
  it("is a link to its address", () => {
    render(<ButtonLink href="/projects">Explore My Projects</ButtonLink>);
    expect(
      screen.getByRole("link", { name: "Explore My Projects" }),
    ).toHaveAttribute("href", "/projects");
  });
});

describe("IconButton", () => {
  it("has an accessible name and hides its icon", () => {
    render(<IconButton icon={Menu} label="Open menu" />);
    const button = screen.getByRole("button", { name: "Open menu" });
    expect(button.querySelector("svg")).toHaveAttribute("aria-hidden", "true");
  });
});

describe("TagList", () => {
  it("lists every tag under its label", () => {
    render(<TagList label="Technologies" tags={["HTML", "CSS"]} />);
    expect(
      screen.getByRole("list", { name: "Technologies" }),
    ).toBeInTheDocument();
    expect(screen.getAllByRole("listitem")).toHaveLength(2);
  });

  it("renders nothing without tags", () => {
    const { container } = render(<TagList label="Technologies" tags={[]} />);
    expect(container).toBeEmptyDOMElement();
  });
});

describe("SectionHeading", () => {
  it("uses the requested heading level", () => {
    render(
      <SectionHeading level={1} label="Archive" title="Projects" id="title" />,
    );
    expect(
      screen.getByRole("heading", { level: 1, name: "Projects" }),
    ).toHaveAttribute("id", "title");
    expect(screen.getByText("Archive")).toBeInTheDocument();
  });
});

describe("Timeline", () => {
  it("shows each item in order and leaves out missing details", () => {
    render(
      <Timeline
        items={[
          { id: "b", title: "Second", subtitle: "School", period: "2025" },
          { id: "a", title: "First", period: "2019 – 2021" },
        ]}
      />,
    );
    expect(
      screen
        .getAllByRole("heading", { level: 3 })
        .map((heading) => heading.textContent),
    ).toEqual(["Second", "First"]);
    expect(screen.getByText("2019 – 2021")).toBeInTheDocument();
  });

  it("renders nothing without items", () => {
    const { container } = render(<Timeline items={[]} />);
    expect(container).toBeEmptyDOMElement();
  });
});

describe("simple containers", () => {
  it("renders a card as the requested element", () => {
    render(<Card as="article">Content</Card>);
    expect(screen.getByRole("article")).toHaveTextContent("Content");
  });

  it("keeps the badge text and image description available", () => {
    render(
      <>
        <Badge>Available</Badge>
        <ArchedImage src="/x.jpg" alt="Desk" width={400} height={500} />
      </>,
    );
    expect(screen.getByText("Available")).toBeInTheDocument();
    expect(screen.getByRole("img", { name: "Desk" })).toBeInTheDocument();
  });

  it("hides the decorative code snippet from assistive technology", () => {
    render(<CodeSnippet fileName="hello.ts" code="const a = 1;" />);
    expect(screen.getByText("const a = 1;").closest("[aria-hidden]")).toBe(
      screen.getByText("hello.ts").closest("[aria-hidden]"),
    );
  });
});
