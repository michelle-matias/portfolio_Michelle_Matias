"use client";

import { Send } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState, type SubmitEvent } from "react";
import { Button } from "@/components/ui/Button";
import { FormField } from "@/components/ui/FormField";
import type { assistantText } from "@/content/pages/assistant";
import { askAssistant } from "@/lib/askAssistant";
import {
  maxQuestionLength,
  readQuestion,
  type AssistantReply,
} from "@/lib/assistantQuestion";
import type { Locale, Localized } from "@/lib/i18n";

type Exchange = {
  id: number;
  question: string;
  /** Missing while the visitor waits. */
  reply?: AssistantReply;
};

type AssistantProps = {
  text: Localized<typeof assistantText>;
  locale: Locale;
  /** The name of each page that an answer can link to, by address. */
  pageNames: Record<string, string>;
};

/** The conversation is kept only until the visitor leaves the page. */
export function Assistant({ text, locale, pageNames }: AssistantProps) {
  const [exchanges, setExchanges] = useState<Exchange[]>([]);
  const [hasError, setHasError] = useState(false);
  const fieldRef = useRef<HTMLInputElement>(null);
  const logRef = useRef<HTMLDivElement>(null);
  const isWaiting = exchanges.some(({ reply }) => !reply);

  // Shows the newest question at the top, without moving the rest of the page.
  useEffect(() => {
    const log = logRef.current;
    const newest = log?.querySelector<HTMLElement>("ol > li:last-child");
    if (log && newest) log.scrollTop = newest.offsetTop;
  }, [exchanges]);

  async function ask(question: string) {
    if (isWaiting) return;

    const id = exchanges.length;
    setHasError(false);
    setExchanges([...exchanges, { id, question }]);

    // Without a connection, the call itself fails.
    const reply = await askAssistant(question, locale).catch(
      (): AssistantReply => ({
        status: "unavailable",
        message: text.unavailable,
        links: [],
      }),
    );
    setExchanges((current) =>
      current.map((exchange) =>
        exchange.id === id ? { ...exchange, reply } : exchange,
      ),
    );

    // Lets the visitor try again, unless they are already writing.
    const field = fieldRef.current;
    const isAnswered =
      reply.status === "answered" || reply.status === "unknown";
    if (field && !field.value && !isAnswered) field.value = question;
  }

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    const field = fieldRef.current;
    if (!field || isWaiting) return;

    const question = readQuestion(field.value);
    field.focus();
    if (!question) {
      setHasError(true);
      return;
    }
    field.value = "";
    void ask(question);
  }

  return (
    <div className="flex min-w-0 flex-col gap-space-md">
      <ul
        aria-label={text.suggestionsLabel}
        className="flex flex-wrap gap-space-xs"
      >
        {text.suggestions.map((suggestion) => (
          <li key={suggestion}>
            <Button variant="secondary" onClick={() => void ask(suggestion)}>
              {suggestion}
            </Button>
          </li>
        ))}
      </ul>

      {/* Always present, so that screen readers read out what is added. */}
      <div
        ref={logRef}
        role="log"
        aria-label={text.conversation}
        tabIndex={exchanges.length > 0 ? 0 : undefined}
        className="relative max-h-96 overflow-y-auto rounded-md"
      >
        {exchanges.length > 0 && (
          <ol className="space-y-space-md">
            {exchanges.map(({ id, question, reply }) => (
              <li key={id} className="space-y-space-xs">
                <div className="rounded-md bg-surface-strong p-space-md">
                  <p className="font-mono text-code-lg text-accent">
                    {text.you}
                  </p>
                  <p className="mt-space-xs wrap-anywhere">{question}</p>
                </div>
                <div className="rounded-md border bg-surface-soft p-space-md">
                  <p className="font-mono text-code-lg text-accent">
                    {text.assistant}
                  </p>
                  <p className="mt-space-xs wrap-anywhere whitespace-pre-line">
                    {reply ? reply.message : text.thinking}
                  </p>
                  {reply && reply.links.length > 0 && (
                    <ul className="mt-space-sm flex flex-wrap gap-x-space-md gap-y-space-xs">
                      {reply.links.map((href) => (
                        <li key={href}>
                          <Link
                            href={href}
                            className="text-accent underline underline-offset-4"
                          >
                            {pageNames[href] ?? href}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </li>
            ))}
          </ol>
        )}
      </div>

      <form
        onSubmit={handleSubmit}
        // The form shows its own error, in the language of the page.
        noValidate
        className="space-y-space-sm"
      >
        <FormField
          ref={fieldRef}
          id="question"
          label={text.question}
          maxLength={maxQuestionLength}
          autoComplete="off"
          error={hasError ? text.invalid : undefined}
        />
        <Button type="submit" aria-disabled={isWaiting}>
          {text.ask}
          <Send aria-hidden="true" className="size-4" />
        </Button>
      </form>
    </div>
  );
}
