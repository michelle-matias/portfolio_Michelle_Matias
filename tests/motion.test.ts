import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const css = readFileSync("src/styles/tokens.css", "utf8");
const readUtility = (name: string) =>
  css.match(new RegExp(`@utility ${name} {[\\s\\S]*?\\n}`))?.[0];

describe("entrance animations", () => {
  it.each(["enter", "reveal"])(
    "%s runs only on screens of people who accept motion",
    (name) => {
      expect(readUtility(name)).toMatch(
        /^@utility \w+ {\s*@media screen and \(prefers-reduced-motion: no-preference\) {[^@]*(@supports|animation:)/,
      );
    },
  );

  it("shows the content where scroll timelines are missing", () => {
    expect(readUtility("reveal")).toMatch(
      /@supports \(animation-timeline: view\(\)\) {\s*animation:/,
    );
  });
});
