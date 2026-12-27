import { expect, test } from "@playwright/test";
import { navigation } from "@/content/navigation";
import { projects } from "@/content/projects";

const paths = [
  ...navigation.map(({ href }) => href),
  ...projects.map(({ slug }) => `/projects/${slug}`),
];

/** What a page may download before the visitor scrolls, compressed. */
const maxPageKilobytes = 600;

for (const path of paths) {
  test(`/en${path} stays light on a phone`, async ({ page }) => {
    let bytes = 0;
    const session = await page.context().newCDPSession(page);
    await session.send("Network.enable");
    session.on("Network.loadingFinished", ({ encodedDataLength }) => {
      bytes += encodedDataLength;
    });

    await page.setViewportSize({ width: 375, height: 800 });
    await page.goto(`/en${path}`, { waitUntil: "networkidle" });
    expect(bytes / 1024).toBeGreaterThan(100);
    expect(bytes / 1024).toBeLessThan(maxPageKilobytes);
  });
}

test("project images are compressed, sized and loaded when needed", async ({
  page,
}) => {
  const formats: string[] = [];
  page.on("response", async (response) => {
    if (response.url().includes("/_next/image")) {
      formats.push(response.headers()["content-type"]);
    }
  });

  for (const { slug } of projects) {
    await page.goto(`/en/projects/${slug}`, { waitUntil: "networkidle" });
    const images = page.getByRole("main").getByRole("img");

    // The large image at the top loads at once. The gallery waits for scrolling.
    await expect(images.first()).not.toHaveAttribute("loading", "lazy");
    await expect(images.last()).toHaveAttribute("loading", "lazy");
    for (const image of await images.all()) {
      // Reserves the space, so that nothing moves when the image arrives.
      await expect(image).toHaveAttribute("width", /^\d+$/);
      await expect(image).toHaveAttribute("height", /^\d+$/);
    }
  }
  expect(new Set(formats)).toEqual(new Set(["image/webp"]));
});
