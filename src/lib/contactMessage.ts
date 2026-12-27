/** The rules of the contact form, used in the browser and on the server. */

/** The longest text that each field accepts. */
export const contactLimits = { name: 100, email: 254, message: 5000 };

export type ContactField = keyof typeof contactLimits;
export type ContactMessage = Record<ContactField, string>;
export type ContactError = "missing" | "invalid" | "tooLong";
export type ContactErrors = Partial<Record<ContactField, ContactError>>;

/** Hidden from visitors. Only automated spam fills it in. */
export const spamTrapField = "website";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function readContactMessage(formData: FormData): ContactMessage {
  const read = (field: ContactField) => {
    const value = formData.get(field);
    return typeof value === "string" ? value.trim() : "";
  };

  return {
    name: read("name"),
    email: read("email"),
    message: read("message"),
  };
}

export function validateContactMessage(message: ContactMessage): ContactErrors {
  const errors: ContactErrors = {};

  for (const field of Object.keys(contactLimits) as ContactField[]) {
    if (!message[field]) errors[field] = "missing";
    else if (message[field].length > contactLimits[field])
      errors[field] = "tooLong";
  }
  if (!errors.email && !emailPattern.test(message.email))
    errors.email = "invalid";

  return errors;
}
