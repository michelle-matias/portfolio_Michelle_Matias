import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { ContactForm } from "@/components/pages/ContactForm";
import { contactFormText } from "@/content/pages/contactForm";
import { localize, type Locale } from "@/lib/i18n";

const sendContactMessage = vi.hoisted(() => vi.fn());
vi.mock("@/lib/sendContactMessage", () => ({ sendContactMessage }));

beforeEach(() => {
  sendContactMessage.mockReset();
});

const renderForm = (locale: Locale = "en") =>
  render(
    <ContactForm
      text={localize(contactFormText, locale)}
      email="owner@example.com"
    />,
  );

const fill = (label: string, value: string) =>
  fireEvent.change(screen.getByLabelText(label), { target: { value } });

function fillAll() {
  fill("Your name", "Sample Visitor");
  fill("Your email", "visitor@example.com");
  fill("Your message", "Hello there");
}

const send = (name = "Send message") =>
  fireEvent.click(screen.getByRole("button", { name }));

describe("ContactForm", () => {
  it("links each error to its field and focuses the first one", async () => {
    renderForm();
    fill("Your name", "Sample Visitor");
    fill("Your email", "visitor");
    send();

    const email = screen.getByLabelText("Your email");
    await waitFor(() => expect(email).toHaveFocus());
    expect(email).toBeInvalid();
    expect(email).toHaveAccessibleDescription(/name@example\.com/);
    expect(screen.getByLabelText("Your message")).toHaveAccessibleDescription(
      "Please write a message.",
    );
    expect(screen.getByLabelText("Your name")).toBeValid();
    expect(screen.getByLabelText("Your name")).toHaveValue("Sample Visitor");
    expect(sendContactMessage).not.toHaveBeenCalled();
  });

  it("shows the errors in Portuguese", async () => {
    renderForm("pt");
    send("Enviar mensagem");
    expect(await screen.findByText("Indique o seu nome.")).toBeInTheDocument();
  });

  it("sends the message and moves the focus to the result", async () => {
    sendContactMessage.mockResolvedValue(true);
    renderForm();
    fillAll();
    send();

    const result = await screen.findByRole("heading", { name: "Message sent" });
    expect(result).toHaveFocus();
    expect(screen.queryByRole("button")).not.toBeInTheDocument();
    const formData: FormData = sendContactMessage.mock.calls[0][0];
    expect(formData.get("message")).toBe("Hello there");
  });

  it.each([
    ["the service refuses it", () => Promise.resolve(false)],
    ["there is no connection", () => Promise.reject(new Error("offline"))],
  ])("keeps the text and offers the email when %s", async (_case, answer) => {
    sendContactMessage.mockImplementation(answer);
    renderForm();
    fillAll();
    send();

    expect(
      await screen.findByRole("link", { name: "owner@example.com" }),
    ).toHaveAttribute("href", "mailto:owner@example.com");
    expect(screen.getByRole("alert")).toHaveTextContent(/could not be sent/);
    expect(screen.getByLabelText("Your message")).toHaveValue("Hello there");
    expect(screen.getByLabelText("Your email")).toHaveValue(
      "visitor@example.com",
    );
  });
});
