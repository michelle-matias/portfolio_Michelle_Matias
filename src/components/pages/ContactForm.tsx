"use client";

import { Send } from "lucide-react";
import { useActionState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/Button";
import { FormField } from "@/components/ui/FormField";
import type { contactFormText } from "@/content/pages/contactForm";
import {
  contactLimits,
  readContactMessage,
  spamTrapField,
  validateContactMessage,
  type ContactErrors,
  type ContactField,
  type ContactMessage,
} from "@/lib/contactMessage";
import type { Localized } from "@/lib/i18n";
import { sendContactMessage } from "@/lib/sendContactMessage";

type FormState = {
  status: "editing" | "invalid" | "failed" | "sent";
  /** Kept, because React empties the form after each attempt. */
  values: ContactMessage;
  errors: ContactErrors;
};

const emptyForm: FormState = {
  status: "editing",
  values: { name: "", email: "", message: "" },
  errors: {},
};

async function submitForm(
  _previous: FormState,
  formData: FormData,
): Promise<FormState> {
  const values = readContactMessage(formData);
  const errors = validateContactMessage(values);
  if (Object.keys(errors).length > 0)
    return { status: "invalid", values, errors };

  // Without a connection, the call itself fails.
  const isSent = await sendContactMessage(formData).catch(() => false);
  return { status: isSent ? "sent" : "failed", values, errors };
}

type ContactFormProps = {
  text: Localized<typeof contactFormText>;
  /** Offered when a message cannot be sent. */
  email: string;
};

export function ContactForm({ text, email }: ContactFormProps) {
  const [{ status, values, errors }, formAction, isSending] = useActionState(
    submitForm,
    emptyForm,
  );
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);

  // Moves the visitor to the result, which screen readers then read out.
  useEffect(() => {
    if (status === "sent") titleRef.current?.focus();
    if (status === "invalid")
      sectionRef.current
        ?.querySelector<HTMLElement>("[aria-invalid=true]")
        ?.focus();
  }, [status, errors]);

  const fieldProps = (field: ContactField) => {
    const error = errors[field];
    return {
      id: field,
      label: text[field],
      defaultValue: values[field],
      error: error && text.errors[field][error],
    };
  };

  return (
    <section
      ref={sectionRef}
      aria-labelledby="contact-form"
      className="rounded-lg border bg-surface p-space-md shadow-card md:p-space-lg"
    >
      <h2
        id="contact-form"
        ref={titleRef}
        tabIndex={-1}
        className="text-headline-md"
      >
        {status === "sent" ? text.sentTitle : text.title}
      </h2>
      {status === "sent" ? (
        <p className="mt-space-sm text-body-lg">{text.sent}</p>
      ) : (
        <form
          action={formAction}
          // The form shows its own errors, in the language of the page.
          noValidate
          className="mt-space-sm space-y-space-md"
        >
          <p className="text-text-muted">{text.required}</p>
          <FormField
            {...fieldProps("name")}
            autoComplete="name"
            maxLength={contactLimits.name}
          />
          <FormField
            {...fieldProps("email")}
            type="email"
            autoComplete="email"
            maxLength={contactLimits.email}
          />
          <FormField {...fieldProps("message")} multiline />
          <div hidden>
            <label htmlFor={spamTrapField}>{text.spamTrap}</label>
            <input
              id={spamTrapField}
              name={spamTrapField}
              tabIndex={-1}
              autoComplete="off"
            />
          </div>
          <div role="alert">
            {status === "failed" && !isSending && (
              <p className="rounded border border-error p-space-md">
                {text.failed}{" "}
                <a
                  href={`mailto:${email}`}
                  className="wrap-anywhere text-accent underline underline-offset-4"
                >
                  {email}
                </a>
                .
              </p>
            )}
          </div>
          <Button type="submit" disabled={isSending}>
            {isSending ? text.sending : text.send}
            <Send aria-hidden="true" className="size-4" />
          </Button>
          <p className="text-text-muted">{text.privacy}</p>
        </form>
      )}
    </section>
  );
}
