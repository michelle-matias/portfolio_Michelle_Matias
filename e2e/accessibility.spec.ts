import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";
import { navigation } from "@/content/navigation";
import { projects } from "@/content/projects";
import { addLocale, locales } from "@/lib/i18n";

const paths = [
  ...navigation.map(({ href }) => href),
  ...projects.map(({ slug }) => `/projects/${slug}`),
  "/unknown-page",
];
const phone = { width: 375, height: 800 };
const desktop = { width: 1280, height: 800 };
/** WCAG tests reflow at this size: 1280 by 1024 at 400% zoom. */
const zoomed = { width: 320, height: 256 };

async function expectNoViolations(page: Page) {
  const { violations } = await new AxeBuilder({ page })
    .withTags([
      "wcag2a",
      "wcag2aa",
      "wcag21a",
      "wcag21aa",
      "wcag22aa",
      "best-practice",
    ])
    .analyze();
  const summary = violations.map(({ id, nodes }) => ({
    id,
    elements: nodes.map(({ target }) => target.join(" ")),
  }));
  expect(summary).toEqual([]);
}

function getPageWidth(page: Page) {
  return page.evaluate(() => document.documentElement.scrollWidth);
}

for (const locale of locales) {
  for (const path of paths) {
    const address = addLocale(path, locale);

    for (const theme of ["light", "dark"] as const) {
      test(`${address} has no violations in the ${theme} theme`, async ({
        page,
      }) => {
        await page.emulateMedia({ colorScheme: theme });
        for (const size of [desktop, phone]) {
          await page.setViewportSize(size);
          await page.goto(address);
          await expectNoViolations(page);
        }
      });
    }

    test(`${address} needs no sideways scrolling at 400% zoom`, async ({
      page,
    }) => {
      await page.setViewportSize(zoomed);
      await page.goto(address);
      expect(await getPageWidth(page)).toBe(zoomed.width);
    });

    test(`${address} shows where the keyboard focus is`, async ({ page }) => {
      await page.goto(address);
      await expect(page.getByRole("main")).toBeVisible();
      const stops = await page.evaluate(() => {
        return document.querySelectorAll("a, button, input, textarea").length;
      });

      for (let stop = 0; stop < stops; stop += 1) {
        await page.keyboard.press("Tab");
        const focus = await page.evaluate(() => {
          const element = document.activeElement;
          if (!element || element === document.body) return null;

          const { left, top, width, height } = element.getBoundingClientRect();
          const atCentre = document.elementFromPoint(
            left + width / 2,
            top + height / 2,
          );
          return {
            name: element.outerHTML.slice(0, 120),
            outlined: getComputedStyle(element).outlineStyle !== "none",
            uncovered: Boolean(
              atCentre &&
              (element.contains(atCentre) || atCentre.contains(element)),
            ),
          };
        });
        // The last stop is followed by the browser's own controls.
        if (!focus) break;
        expect(focus).toMatchObject({ outlined: true, uncovered: true });
      }
      expect(stops).toBeGreaterThan(5);
    });
  }
}

test("words wrap when a visitor widens the spacing of the text", async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 800 });
  for (const path of paths) {
    await page.goto(addLocale(path, "pt"));
    // The values of WCAG 1.4.12.
    await page.addStyleTag({
      content: `* { line-height: 1.5 !important; letter-spacing: 0.12em !important;
        word-spacing: 0.16em !important; } p { margin-bottom: 2em !important; }`,
    });
    expect(await getPageWidth(page), path).toBe(320);

    // A long word can leave its card and still fit on the screen.
    const overflowingItems = await page
      .getByRole("main")
      .getByRole("listitem")
      .evaluateAll((items) =>
        items
          .filter(({ scrollWidth, clientWidth }) => scrollWidth > clientWidth)
          .map(({ textContent }) => textContent),
      );
    expect(overflowingItems, path).toEqual([]);
  }
});

test("the header leaves the screen free when there is little height", async ({
  page,
}) => {
  const header = page.getByRole("banner");
  await page.setViewportSize(zoomed);
  await page.goto("/en/about");
  await page.mouse.wheel(0, 600);
  await expect(header).not.toBeInViewport();

  await page.setViewportSize(phone);
  await expect(header).toBeInViewport();
});

test("high contrast modes show what is selected", async ({ page }) => {
  await page.emulateMedia({ forcedColors: "active" });
  await page.goto("/en/projects");
  const getBackground = (name: string, role: "link" | "button") =>
    page
      .getByRole(role, { name, exact: true })
      .first()
      .evaluate((element) => getComputedStyle(element).backgroundColor);

  expect(await getBackground("Projects", "link")).not.toBe(
    await getBackground("About", "link"),
  );
  expect(await getBackground("All", "button")).not.toBe(
    await getBackground("Expo", "button"),
  );
});

test("the first stop of the keyboard skips to the content", async ({
  page,
}) => {
  await page.goto("/en/about");
  await page.keyboard.press("Tab");
  await expect(page.getByText("Skip to main content")).toBeFocused();
  await page.keyboard.press("Enter");
  await page.keyboard.press("Tab");
  const isInContent = await page.evaluate(() =>
    document.querySelector("main")?.contains(document.activeElement),
  );
  expect(isInContent).toBe(true);
});

for (const theme of ["light", "dark"] as const) {
  test.describe(`states that need an action, in the ${theme} theme`, () => {
    test.use({ colorScheme: theme });

    test("the open menu has no violations and closes on Escape", async ({
      page,
    }) => {
      await page.setViewportSize(phone);
      await page.goto("/en");
      const menu = page.getByRole("button", { name: "Menu" });
      await menu.press("Enter");
      await expect(menu).toHaveAttribute("aria-expanded", "true");
      await expectNoViolations(page);

      await page.keyboard.press("Escape");
      await expect(menu).toBeFocused();
      await expect(menu).toHaveAttribute("aria-expanded", "false");
    });

    test("the errors of the contact form have no violations", async ({
      page,
    }) => {
      await page.goto("/en/contact");
      await page.getByRole("button", { name: "Send message" }).press("Enter");
      await expect(page.getByLabel("Your name")).toBeFocused();
      await expect(page.getByLabel("Your name")).toHaveAccessibleDescription(
        "Please enter your name.",
      );
      await expectNoViolations(page);
    });

    test("the assistant has no violations when it is unavailable", async ({
      page,
    }) => {
      // Never sends a real question.
      await page.route("**/*", (route) =>
        route.request().method() === "POST" ? route.abort() : route.fallback(),
      );
      await page.setViewportSize(phone);
      await page.goto("/en");
      const question = page.getByLabel("Your question");
      test.skip(
        !process.env.CI && !(await question.isVisible()),
        "The build has no ANTHROPIC_API_KEY.",
      );

      await question.fill("What is Michelle studying?");
      await question.press("Enter");
      await expect(page.getByRole("log")).toContainText("cannot answer");
      await expect(question).toBeFocused();
      await expect(question).toHaveValue("What is Michelle studying?");
      await expectNoViolations(page);
    });

    test("an enlarged screenshot has no violations and returns the focus", async ({
      page,
    }) => {
      await page.goto("/en/projects/mimo");
      const screenshot = page.getByRole("button", { name: /planner/i }).first();
      await screenshot.press("Enter");
      await expect(page.getByRole("dialog")).toBeVisible();
      await expectNoViolations(page);

      await page.keyboard.press("Escape");
      await expect(screenshot).toBeFocused();
    });
  });
}
