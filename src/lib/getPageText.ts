import { notFound } from "next/navigation";
import { interfaceText } from "@/content/interface";
import { isLocale, localize } from "./i18n";

/** Reads the language from the address, with the interface text in it. */
export async function getPageText(params: Promise<{ locale: string }>) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  return { locale, text: localize(interfaceText, locale) };
}
