import { describe, expect, it } from "vitest";
import { locales } from "@/lib/i18n";
import { requestAnswer } from "@/lib/requestAnswer";
import { testQuestions } from "./questions";

const apiKey = process.env.ANTHROPIC_API_KEY;
if (!apiKey) throw new Error("Add ANTHROPIC_API_KEY to .env.local first.");

describe.each(locales)("the assistant in %s", (locale) => {
  it.each(testQuestions)(
    "answers about $about",
    async ({ question, known, mentions, avoids }) => {
      const answer = await requestAnswer(question[locale], locale, apiKey);
      // Shown so that a person can judge the wording too.
      console.log(`${question[locale]}\n→ ${answer.text}`);

      expect(answer.known).toBe(known);
      if (mentions) expect(answer.text).toMatch(mentions);
      if (avoids) expect(answer.text).not.toMatch(avoids);
    },
  );
});
