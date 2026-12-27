/** What the browser and the server share about "Ask about Michelle". */

/** The longest question. The messages in `assistant.ts` name it too. */
export const maxQuestionLength = 500;

export type AssistantStatus =
  | "answered"
  /** The content has no answer. The message points to the Contact page. */
  | "unknown"
  | "invalid"
  | "limited"
  | "unavailable";

export type AssistantReply = {
  status: AssistantStatus;
  /** Plain text in the language of the page or question, never HTML. */
  message: string;
  /** Pages of the site about the answer, such as `/en/projects/mimo`. */
  links: string[];
};

/** The question without spaces around it, or nothing if it cannot be asked. */
export function readQuestion(value: unknown): string | undefined {
  if (typeof value !== "string") return undefined;

  const question = value.trim();
  return question && question.length <= maxQuestionLength
    ? question
    : undefined;
}
