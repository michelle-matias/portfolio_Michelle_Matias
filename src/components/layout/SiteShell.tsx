import type { ReactNode } from "react";
import { interfaceText } from "@/content/interface";
import { localize, type Locale } from "@/lib/i18n";
import { Footer } from "./Footer";
import { Header } from "./Header";

const mainContentId = "main-content";

type SiteShellProps = { locale: Locale; children: ReactNode };

/** Everything that surrounds a page. Pages must not add their own `<main>`. */
export function SiteShell({ locale, children }: SiteShellProps) {
  return (
    <div className="flex min-h-dvh flex-col">
      <a
        href={`#${mainContentId}`}
        className="sr-only rounded-full bg-accent px-6 py-3 text-button text-on-accent focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-20 focus:px-6 focus:py-3"
      >
        {localize(interfaceText.skipToContent, locale)}
      </a>
      <Header locale={locale} />
      <main
        id={mainContentId}
        tabIndex={-1}
        className="grow *:enter focus-visible:shadow-none focus-visible:outline-none"
      >
        {children}
      </main>
      <Footer locale={locale} />
    </div>
  );
}
