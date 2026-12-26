"use client";

import { usePathname } from "next/navigation";
import {
  addLocale,
  languageNames,
  languageTags,
  locales,
  removeLocale,
  type Locale,
} from "@/lib/i18n";
import { joinClasses } from "@/lib/joinClasses";

type LanguageSwitchProps = { currentLocale: Locale; label: string };

/**
 * Links to the current page in each language. They are plain links because a
 * new language replaces the whole document: a client-side navigation would
 * reset the `<html>` element and lose the chosen theme.
 */
export function LanguageSwitch({ currentLocale, label }: LanguageSwitchProps) {
  const path = removeLocale(usePathname());

  return (
    <ul aria-label={label} className="flex items-center gap-1">
      {locales.map((locale) => {
        const isCurrent = locale === currentLocale;

        return (
          <li key={locale}>
            <a
              href={addLocale(path, locale)}
              lang={languageTags[locale]}
              hrefLang={languageTags[locale]}
              aria-current={isCurrent ? "true" : undefined}
              className={joinClasses(
                "inline-flex size-11 items-center justify-center rounded-full font-mono text-code-lg transition",
                isCurrent
                  ? "bg-surface-strong text-text"
                  : "text-text-muted enabled-hover:bg-surface-soft enabled-hover:text-text",
              )}
            >
              <span className="uppercase">{locale}</span>
              <span className="sr-only">: {languageNames[locale]}</span>
            </a>
          </li>
        );
      })}
    </ul>
  );
}
