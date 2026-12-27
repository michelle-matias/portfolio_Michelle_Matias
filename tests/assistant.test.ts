// @vitest-environment node
import { beforeEach, afterEach, describe, expect, it, vi } from "vitest";
import { assistantText } from "@/content/pages/assistant";
import { askAssistant } from "@/lib/askAssistant";
import { maxQuestionLength } from "@/lib/assistantQuestion";
import { createUsageLimit } from "@/lib/createUsageLimit";
import { getPortfolioFacts, portfolioPages } from "@/lib/getPortfolioFacts";

const visitor = vi.hoisted(() => ({ address: "" }));
vi.mock("next/headers", () => ({
  headers: async () => new Headers({ "x-forwarded-for": visitor.address }),
}));

const fetchMock = vi.fn();
let visitors = 0;

/** The answer of the AI service, without calling it. */
function simulateAnswer(answer: unknown, stopReason = "end_turn") {
  fetchMock.mockImplementation(async () =>
    Response.json({
      id: "msg_test",
      type: "message",
      role: "assistant",
      content: [
        { type: "thinking", thinking: "", signature: "" },
        { type: "text", text: JSON.stringify(answer) },
      ],
      stop_reason: stopReason,
      usage: { input_tokens: 1, output_tokens: 1 },
    }),
  );
}

function getRequest() {
  return JSON.parse(fetchMock.mock.calls[0][1].body);
}

beforeEach(() => {
  visitors += 1;
  visitor.address = `visitor-${visitors}`;
  fetchMock.mockReset();
  simulateAnswer({ known: true, text: "An answer.", pages: ["/skills"] });
  vi.stubGlobal("fetch", fetchMock);
  vi.stubEnv("ANTHROPIC_API_KEY", "test-key");
  vi.spyOn(console, "error").mockImplementation(() => {});
});

afterEach(() => {
  vi.unstubAllGlobals();
  vi.unstubAllEnvs();
  vi.restoreAllMocks();
});

describe("askAssistant", () => {
  it("answers with links in the language of the page", async () => {
    await expect(askAssistant(" What skills? ", "pt")).resolves.toEqual({
      status: "answered",
      message: "An answer.",
      links: ["/pt/skills"],
    });
    expect(getRequest().messages).toEqual([
      { role: "user", content: "What skills?" },
    ]);
  });

  it("points to the Contact page when the content has no answer", async () => {
    simulateAnswer({ known: false, text: "It does not say.", pages: ["/"] });
    await expect(askAssistant("Salary?", "en")).resolves.toEqual({
      status: "unknown",
      message: "It does not say.",
      links: ["/en/contact"],
    });
  });

  it("only links to pages of this site", async () => {
    simulateAnswer({
      known: true,
      text: "An answer.",
      pages: ["https://example.com", "/projects/mimo"],
    });
    const reply = await askAssistant("mimo?", "en");
    expect(reply.links).toEqual(["/en/projects/mimo"]);
  });

  it.each([
    ["empty", "  "],
    ["too long", "a".repeat(maxQuestionLength + 1)],
    ["not a text", { question: "Skills?" }],
  ])("refuses a question that is %s", async (_case, question) => {
    const reply = await askAssistant(question, "en");
    expect(reply.status).toBe("invalid");
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("limits the questions of one visitor", async () => {
    for (let count = 0; count < 10; count += 1) {
      await askAssistant("Skills?", "en");
    }
    await expect(askAssistant("Skills?", "en")).resolves.toMatchObject({
      status: "limited",
      message: assistantText.limited.en,
    });
    expect(fetchMock).toHaveBeenCalledTimes(10);

    visitor.address = "somebody-else";
    const reply = await askAssistant("Skills?", "en");
    expect(reply.status).toBe("answered");
  });

  it("explains a missing key", async () => {
    vi.stubEnv("ANTHROPIC_API_KEY", "");
    await expect(askAssistant("Skills?", "pt")).resolves.toEqual({
      status: "unavailable",
      message: assistantText.unavailable.pt,
      links: ["/pt/contact"],
    });
  });

  it.each([
    [
      "an error",
      () => fetchMock.mockResolvedValue(new Response("{}", { status: 400 })),
    ],
    ["an unexpected answer", () => simulateAnswer({ text: "No status." })],
    [
      "an unfinished answer",
      () =>
        simulateAnswer({ known: true, text: "An", pages: [] }, "max_tokens"),
    ],
  ])("explains %s, without logging the question", async (_case, simulate) => {
    simulate();
    const reply = await askAssistant("A private question", "en");
    expect(reply.status).toBe("unavailable");
    expect(JSON.stringify(vi.mocked(console.error).mock.calls)).not.toContain(
      "private",
    );
  });
});

describe("the request to the AI service", () => {
  it("contains the published content and limits the answer", async () => {
    await askAssistant("Skills?", "en");
    const { system, max_tokens: maxTokens } = getRequest();
    expect(system[0].text).toContain(JSON.stringify(getPortfolioFacts("en")));
    expect(maxTokens).toBeLessThanOrEqual(2000);
  });

  it("offers every page that an answer can link to", () => {
    expect(portfolioPages).toContain("/contact");
    expect(portfolioPages).toContain("/projects/mimo");
  });
});

describe("createUsageLimit", () => {
  it("counts again after the period", () => {
    vi.useFakeTimers();
    const allow = createUsageLimit({ max: 1, periodMs: 1000 });
    expect([allow("a"), allow("a"), allow("b")]).toEqual([true, false, true]);

    vi.advanceTimersByTime(1000);
    expect(allow("a")).toBe(true);
    vi.useRealTimers();
  });
});
