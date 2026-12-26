import { fireEvent, render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { ThemeSwitch } from "@/components/layout/ThemeSwitch";
import { themeScript } from "@/lib/theme";

let systemIsDark = false;
let notifySystemChange: () => void = () => {};

beforeEach(() => {
  systemIsDark = false;
  localStorage.clear();
  delete document.documentElement.dataset.theme;
  vi.stubGlobal("matchMedia", () => ({
    get matches() {
      return systemIsDark;
    },
    addEventListener: (_type: string, listener: () => void) => {
      notifySystemChange = listener;
    },
    removeEventListener: () => {},
  }));
});

const currentTheme = () => document.documentElement.dataset.theme;
const runThemeScript = () => new Function(themeScript)();
const themeSwitch = () => screen.getByRole("button", { name: "Dark theme" });

describe("theme script", () => {
  it("follows the system when nothing is saved", () => {
    systemIsDark = true;
    runThemeScript();
    expect(currentTheme()).toBe("dark");
  });

  it("prefers the saved choice", () => {
    systemIsDark = true;
    localStorage.setItem("theme", "light");
    runThemeScript();
    expect(currentTheme()).toBe("light");
  });

  it("ignores an invalid saved value", () => {
    localStorage.setItem("theme", "purple");
    runThemeScript();
    expect(currentTheme()).toBe("light");
  });
});

describe("ThemeSwitch", () => {
  it("changes and remembers the theme", () => {
    runThemeScript();
    render(<ThemeSwitch label="Dark theme" />);
    expect(themeSwitch()).toHaveAttribute("aria-pressed", "false");

    fireEvent.click(themeSwitch());
    expect(currentTheme()).toBe("dark");
    expect(localStorage.getItem("theme")).toBe("dark");
  });

  it("shows the theme chosen before it loaded", () => {
    localStorage.setItem("theme", "dark");
    runThemeScript();
    render(<ThemeSwitch label="Dark theme" />);
    expect(themeSwitch()).toHaveAttribute("aria-pressed", "true");
  });

  it("applies the saved choice where the script did not run", () => {
    systemIsDark = true;
    localStorage.setItem("theme", "light");
    render(<ThemeSwitch label="Dark theme" />);
    expect(currentTheme()).toBe("light");
  });

  it("follows system changes only until a choice is saved", () => {
    runThemeScript();
    render(<ThemeSwitch label="Dark theme" />);

    systemIsDark = true;
    notifySystemChange();
    expect(currentTheme()).toBe("dark");

    fireEvent.click(themeSwitch());
    notifySystemChange();
    expect(localStorage.getItem("theme")).toBe(currentTheme());
  });
});
