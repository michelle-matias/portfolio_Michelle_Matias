import type { ReactNode } from "react";
import { Header } from "./Header";

const mainContentId = "main-content";

/** Everything that surrounds a page. Pages must not add their own `<main>`. */
export function SiteShell({ children }: { children: ReactNode }) {
  return (
    <>
      <a
        href={`#${mainContentId}`}
        className="sr-only rounded-full bg-accent px-6 py-3 text-button text-on-accent focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-20 focus:px-6 focus:py-3"
      >
        Skip to main content
      </a>
      <Header />
      <main
        id={mainContentId}
        tabIndex={-1}
        className="focus-visible:shadow-none focus-visible:outline-none"
      >
        {children}
      </main>
    </>
  );
}
