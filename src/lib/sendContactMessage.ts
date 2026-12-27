"use server";

import { profile } from "@/content/profile";
import {
  readContactMessage,
  spamTrapField,
  validateContactMessage,
} from "@/lib/contactMessage";

/**
 * Resend's shared sender. It only delivers to the address of the Resend
 * account, which must be the email address in `profile.ts`.
 */
const sender = "Portfolio <onboarding@resend.dev>";

/** Emails the message to the owner and says whether that worked. */
export async function sendContactMessage(formData: FormData): Promise<boolean> {
  // Spam gets the usual answer, so that it does not learn to avoid the trap.
  if (formData.get(spamTrapField)) return true;

  const { name, email, message } = readContactMessage(formData);
  const errors = validateContactMessage({ name, email, message });
  if (Object.keys(errors).length > 0) return false;

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey || !profile.links.email) {
    console.error(
      "The contact form needs RESEND_API_KEY and an email address.",
    );
    return false;
  }

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: sender,
        to: profile.links.email,
        reply_to: email,
        subject: `Portfolio message from ${name.replace(/\s+/g, " ")}`,
        text: `${message}\n\n${name}\n${email}`,
      }),
      signal: AbortSignal.timeout(10_000),
    });
    // The visitor's details stay out of the log.
    if (!response.ok) console.error(`Resend answered ${response.status}.`);
    return response.ok;
  } catch {
    console.error("Resend could not be reached.");
    return false;
  }
}
