import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { profile } from "@/content/profile";
import {
  contactLimits,
  validateContactMessage,
  type ContactMessage,
} from "@/lib/contactMessage";
import { sendContactMessage } from "@/lib/sendContactMessage";

const fetchMock = vi.fn();
const valid: ContactMessage = {
  name: "Sample Visitor",
  email: "visitor@example.com",
  message: "Hello there",
};

function createForm(values: Record<string, string>) {
  const formData = new FormData();
  for (const [name, value] of Object.entries(values)) formData.set(name, value);
  return formData;
}

beforeEach(() => {
  fetchMock.mockReset().mockResolvedValue(new Response("{}"));
  vi.stubGlobal("fetch", fetchMock);
  vi.stubEnv("RESEND_API_KEY", "test-key");
  vi.spyOn(console, "error").mockImplementation(() => {});
});

afterEach(() => {
  vi.unstubAllGlobals();
  vi.unstubAllEnvs();
  vi.restoreAllMocks();
});

describe("validateContactMessage", () => {
  it.each(["visitor", "visitor@example", "a b@example.com", "@example.com"])(
    "refuses the address %s",
    (email) => {
      expect(validateContactMessage({ ...valid, email })).toEqual({
        email: "invalid",
      });
    },
  );

  it("limits the length of each field", () => {
    const message = "a".repeat(contactLimits.message + 1);
    expect(validateContactMessage({ ...valid, message })).toEqual({
      message: "tooLong",
    });
  });
});

describe("sendContactMessage", () => {
  it("emails the owner, with the visitor as the reply address", async () => {
    const form = createForm({ ...valid, name: "Sample\r\nVisitor" });
    await expect(sendContactMessage(form)).resolves.toBe(true);

    const [url, options] = fetchMock.mock.calls[0];
    expect(url).toBe("https://api.resend.com/emails");
    expect(options.headers.Authorization).toBe("Bearer test-key");
    expect(JSON.parse(options.body)).toMatchObject({
      to: profile.links.email,
      reply_to: valid.email,
      subject: "Portfolio message from Sample Visitor",
      text: expect.stringContaining(valid.message),
    });
  });

  it("checks the message again on the server", async () => {
    const form = createForm({ ...valid, email: "visitor" });
    await expect(sendContactMessage(form)).resolves.toBe(false);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("drops spam without sending it", async () => {
    const form = createForm({ ...valid, website: "https://example.com" });
    await expect(sendContactMessage(form)).resolves.toBe(true);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("reports a missing key", async () => {
    vi.stubEnv("RESEND_API_KEY", "");
    await expect(sendContactMessage(createForm(valid))).resolves.toBe(false);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it.each([
    ["an error", () => Promise.resolve(new Response("", { status: 429 }))],
    ["no answer", () => Promise.reject(new Error("timeout"))],
  ])("reports %s from Resend", async (_case, answer) => {
    fetchMock.mockImplementation(answer);
    await expect(sendContactMessage(createForm(valid))).resolves.toBe(false);
  });
});
