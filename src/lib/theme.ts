export type Theme = "light" | "dark";

const storageKey = "theme";
const darkQuery = "(prefers-color-scheme: dark)";

/**
 * Runs before the first paint, so the page never flashes the wrong theme.
 * Uses the visitor's saved choice, or else the system setting.
 */
export const themeScript = `(function(){var t;try{t=localStorage.getItem("${storageKey}")}catch(e){}if(t!=="light"&&t!=="dark")t=matchMedia("${darkQuery}").matches?"dark":"light";document.documentElement.dataset.theme=t})()`;

function readSavedTheme(): Theme | undefined {
  try {
    const saved = localStorage.getItem(storageKey);
    return saved === "light" || saved === "dark" ? saved : undefined;
  } catch {
    // Storage can be blocked. The choice then lasts until the page reloads.
    return undefined;
  }
}

export function getTheme(): Theme {
  return document.documentElement.dataset.theme === "dark" ? "dark" : "light";
}

export function saveTheme(theme: Theme) {
  document.documentElement.dataset.theme = theme;
  try {
    localStorage.setItem(storageKey, theme);
  } catch {
    // See readSavedTheme.
  }
}

/** Reports theme changes, and follows the system until a choice is saved. */
export function subscribeToTheme(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, {
    attributeFilter: ["data-theme"],
  });

  const systemTheme = matchMedia(darkQuery);
  function followSystem() {
    if (readSavedTheme()) return;
    document.documentElement.dataset.theme = systemTheme.matches
      ? "dark"
      : "light";
  }

  // Next.js renders 404 pages in the browser, where `themeScript` does not run.
  if (!document.documentElement.dataset.theme) {
    const saved = readSavedTheme();
    if (saved) document.documentElement.dataset.theme = saved;
    else followSystem();
  }
  systemTheme.addEventListener("change", followSystem);

  return () => {
    observer.disconnect();
    systemTheme.removeEventListener("change", followSystem);
  };
}
