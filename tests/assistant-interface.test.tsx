import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { HomeAssistant } from "@/components/pages/HomeAssistant";
import type { AssistantReply } from "@/lib/assistantQuestion";
import type { Locale } from "@/lib/i18n";

const askAssistant = vi.hoisted(() => vi.fn());
vi.mock("@/lib/askAssistant", () => ({ askAssistant }));

const answer: AssistantReply = {
  status: "answered",
  message: "A sample answer.",
  links: ["/en/projects/mimo"],
};

beforeEach(() => {
  askAssistant.mockReset().mockResolvedValue(answer);
  vi.stubEnv("ANTHROPIC_API_KEY", "placeholder");
});
afterEach(() => vi.unstubAllEnvs());

const renderAssistant = (locale: Locale = "en") =>
  render(<HomeAssistant locale={locale} />);

const getField = () => screen.getByLabelText<HTMLInputElement>("Your question");

function ask(question: string) {
  fireEvent.change(getField(), { target: { value: question } });
  fireEvent.click(screen.getByRole("button", { name: "Ask" }));
}

describe("Ask about Michelle", () => {
  it("is left out when there is no key", () => {
    vi.stubEnv("ANTHROPIC_API_KEY", "");
    const { container } = renderAssistant();
    expect(container).toBeEmptyDOMElement();
  });

  it("says that answers come from AI and where questions go", () => {
    renderAssistant();
    expect(screen.getByText(/AI can make mistakes/)).toHaveTextContent(
      /sent to Claude/,
    );
  });

  it("shows the answer with a link to the page about it", async () => {
    renderAssistant();
    ask("  What is mimo?  ");

    const log = screen.getByRole("log", { name: "Questions and answers" });
    expect(log).toHaveTextContent("What is mimo?");
    expect(log).toHaveTextContent("Looking for the answer…");
    expect(await screen.findByText("A sample answer.")).toBeInTheDocument();
    expect(log).not.toHaveTextContent("Looking for the answer…");
    expect(screen.getByRole("link", { name: "mimo" })).toHaveAttribute(
      "href",
      "/en/projects/mimo",
    );
    expect(askAssistant).toHaveBeenCalledWith("What is mimo?", "en");
    expect(getField()).toHaveValue("");
    expect(getField()).toHaveFocus();
  });

  it("asks a suggested question in Portuguese", async () => {
    renderAssistant("pt");
    fireEvent.click(
      screen.getByRole("button", { name: "O que estuda a Michelle?" }),
    );
    expect(await screen.findByText("A sample answer.")).toBeInTheDocument();
    expect(askAssistant).toHaveBeenCalledWith("O que estuda a Michelle?", "pt");
  });

  it("sends one question at a time and keeps the next one", async () => {
    let reply: (value: AssistantReply) => void = () => {};
    askAssistant.mockReturnValue(
      new Promise((resolve) => {
        reply = resolve;
      }),
    );
    renderAssistant();
    ask("First question");
    ask("Second question");

    expect(askAssistant).toHaveBeenCalledTimes(1);
    expect(getField()).toHaveValue("Second question");
    reply({ ...answer, status: "unavailable" });
    expect(await screen.findByText("A sample answer.")).toBeInTheDocument();
    expect(getField()).toHaveValue("Second question");
  });

  it("explains an empty question", () => {
    renderAssistant();
    ask("   ");
    expect(getField()).toBeInvalid();
    expect(getField()).toHaveFocus();
    expect(getField()).toHaveAccessibleDescription(/up to 500 characters/);
    expect(askAssistant).not.toHaveBeenCalled();
  });

  it("shows answers as text, never as HTML", async () => {
    askAssistant.mockResolvedValue({ ...answer, message: "<b>Bold</b>" });
    renderAssistant();
    ask("Anything");
    expect(await screen.findByText("<b>Bold</b>")).toBeInTheDocument();
  });

  it.each([
    [
      "the limit is reached",
      () =>
        Promise.resolve({
          ...answer,
          status: "limited",
          message: "Later, please.",
        }),
      /Later, please/,
    ],
    [
      "there is no connection",
      () => Promise.reject(new Error("offline")),
      /cannot answer right now/,
    ],
  ])(
    "returns the question to the field when %s",
    async (_case, reply, message) => {
      askAssistant.mockImplementation(reply);
      renderAssistant();
      ask("What is mimo?");
      expect(await screen.findByText(message)).toBeInTheDocument();
      await waitFor(() => expect(getField()).toHaveValue("What is mimo?"));
    },
  );
});
