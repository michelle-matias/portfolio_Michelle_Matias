"use server";

import { headers } from "next/headers";
import { assistantText } from "@/content/pages/assistant";
import { readQuestion, type AssistantReply } from "@/lib/assistantQuestion";
import { createUsageLimit } from "@/lib/createUsageLimit";
import { addLocale, defaultLocale, isLocale } from "@/lib/i18n";
import { requestAnswer } from "@/lib/requestAnswer";

const minute = 60_000;

const allowVisitor = createUsageLimit({ max: 10, periodMs: 10 * minute });
/** Protects the spending if one visitor hides behind many addresses. */
const allowSite = createUsageLimit({ max: 200, periodMs: 24 * 60 * minute });

/** The visitor's address is only counted, in memory. It is never logged. */
async function getVisitor() {
  const forwardedFor = (await headers()).get("x-forwarded-for");
  return forwardedFor?.split(",")[0].trim() || "unknown";
}

/**
 * Answers a question about the owner from the content of the site. Visitors can
 * call this with any value, so both parameters are checked here.
 */
export async function askAssistant(
  question: unknown,
  pageLocale: unknown,
): Promise<AssistantReply> {
  const locale =
    typeof pageLocale === "string" && isLocale(pageLocale)
      ? pageLocale
      : defaultLocale;
  const refuse = (
    status: "invalid" | "limited" | "unavailable",
  ): AssistantReply => ({
    status,
    message: assistantText[status][locale],
    links: status === "invalid" ? [] : [addLocale("/contact", locale)],
  });

  const validQuestion = readQuestion(question);
  if (!validQuestion) return refuse("invalid");

  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) {
    console.error("The assistant needs ANTHROPIC_API_KEY.");
    return refuse("unavailable");
  }

  if (!allowVisitor(await getVisitor()) || !allowSite("site")) {
    return refuse("limited");
  }

  try {
    const { known, text, pages } = await requestAnswer(
      validQuestion,
      locale,
      apiKey,
    );
    return {
      status: known ? "answered" : "unknown",
      message: text,
      links: (known ? pages : ["/contact"]).map((page) =>
        addLocale(page, locale),
      ),
    };
  } catch (error) {
    // Only the status, because an error could repeat the question or answer.
    const { status } = error as { status?: number };
    console.error(`The assistant got no answer. Status: ${status ?? "none"}.`);
    return refuse("unavailable");
  }
}
