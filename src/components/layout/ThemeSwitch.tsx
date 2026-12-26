"use client";

import { Moon, Sun } from "lucide-react";
import { useSyncExternalStore } from "react";
import { IconButton } from "@/components/ui/IconButton";
import { getTheme, saveTheme, subscribeToTheme } from "@/lib/theme";

export function ThemeSwitch({ label }: { label: string }) {
  const theme = useSyncExternalStore(
    subscribeToTheme,
    getTheme,
    () => "light" as const,
  );
  const isDark = theme === "dark";

  return (
    <IconButton
      icon={isDark ? Sun : Moon}
      label={label}
      aria-pressed={isDark}
      onClick={() => saveTheme(isDark ? "light" : "dark")}
    />
  );
}
