import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

/* Checks the colour tokens against WCAG 2.2 AA in both themes. */

const css = readFileSync("src/styles/tokens.css", "utf8");

function readToken(name: string) {
  const value = css.match(new RegExp(`${name}:\\s*([^;]+);`))?.[1];
  if (!value) throw new Error(`Unknown token: ${name}`);
  return value.replace(/\s+/g, " ").trim();
}

function resolveColour(role: string, theme: "light" | "dark") {
  let value = readToken(`--role-${role}`);
  const pair = value.match(/^light-dark\( ?(.+), (.+?) ?\)$/);
  if (pair) value = theme === "light" ? pair[1] : pair[2];
  const palette = value.match(/^var\((--palette-[a-z]+)\)$/);
  if (palette) value = readToken(palette[1]);
  if (!/^#[0-9a-f]{6}$/.test(value)) throw new Error(`Not a colour: ${value}`);
  return value;
}

function luminance(hex: string) {
  const [r, g, b] = [1, 3, 5].map((start) => {
    const channel = parseInt(hex.slice(start, start + 2), 16) / 255;
    return channel <= 0.04045
      ? channel / 12.92
      : ((channel + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrast(a: string, b: string) {
  const [dark, light] = [luminance(a), luminance(b)].sort((x, y) => x - y);
  return (light + 0.05) / (dark + 0.05);
}

const lightAndDarkSurfaces = ["canvas", "surface", "surface-strong"];
const textPairs = [
  ...["text", "text-muted", "accent", "success", "warning", "error"].flatMap(
    (text) => lightAndDarkSurfaces.map((surface) => [text, surface]),
  ),
  ["on-accent", "accent"],
  ["on-accent", "accent-hover"],
  ["text-inverse", "surface-inverse"],
  ["decorative", "surface-inverse"],
];
const controlPairs = ["border-control", "focus"].flatMap((line) =>
  ["canvas", "surface"].map((surface) => [line, surface]),
);

describe.each(["light", "dark"] as const)("%s theme", (theme) => {
  const ratio = (a: string, b: string) =>
    contrast(resolveColour(a, theme), resolveColour(b, theme));

  it.each(textPairs)("%s on %s is readable (4.5:1)", (text, surface) => {
    expect(ratio(text, surface)).toBeGreaterThanOrEqual(4.5);
  });

  it.each(controlPairs)("%s on %s is visible (3:1)", (line, surface) => {
    expect(ratio(line, surface)).toBeGreaterThanOrEqual(3);
  });
});
