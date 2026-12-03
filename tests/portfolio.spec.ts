import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
test("server delivers complete content and valid linked structured data", async ({
  request,
}) => {
  for (const path of [
    "/",
    "/work",
    "/about",
    "/tencio",
    "/contact",
    "/work/altrex-gms",
    "/work/tencio-menu-hub",
    "/work/bloom-space",
    "/work/mensclub",
  ]) {
    const response = await request.get(path);
    expect(response.status()).toBe(200);
    const html = await response.text();
    const title = html.match(/<title>([^<]+)<\/title>/)?.[1];
    expect(title).toBeDefined();
    expect(title).toContain("Irshad Konnola");
    expect(title?.match(/Irshad Konnola/g)).toHaveLength(1);
    expect(html).toContain(`property="og:title" content="${title}"`);
    expect(html).toContain(`name="twitter:title" content="${title}"`);
    expect(html).toContain("<h1");
    expect(html).toContain('rel="canonical"');
    expect(html).toContain('name="description"');
    expect(html).not.toContain('src="undefined"');
    const blocks = [
      ...html.matchAll(
        /<script type="application\/ld\+json">([\s\S]*?)<\/script>/g,
      ),
    ];
    for (const match of blocks)
      expect(() => JSON.parse(match[1])).not.toThrow();
  }
  expect((await request.get("/work/missing-project")).status()).toBe(404);
  expect(
    (await request.get("/resume.pdf")).headers()["content-type"],
  ).toContain("pdf");
  expect(await (await request.get("/sitemap.xml")).text()).toContain(
    "/work/altrex-gms",
  );
  expect(
    (await request.get("/opengraph-image")).headers()["content-type"],
  ).toContain("image/png");
});
test("work navigation, responsive layout, and accessible content", async ({
  page,
}, info) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  for (const path of [
    "/",
    "/work",
    "/about",
    "/tencio",
    "/contact",
    "/work/altrex-gms",
    "/work/tencio-menu-hub",
  ]) {
    await page.goto(path);
    await expect(page.locator("h1")).toBeVisible();
    await page.evaluate(() => document.fonts.ready);
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    ).toBe(true);
    const results = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
      .analyze();
    expect(
      results.violations,
      JSON.stringify(
        results.violations.map((v) => ({
          id: v.id,
          nodes: v.nodes.map((n) => n.target),
        })),
      ),
    ).toEqual([]);
    if (
      path === "/" ||
      path === "/about" ||
      path === "/work/altrex-gms" ||
      path === "/work/tencio-menu-hub"
    ) {
      for (const img of await page.locator("main img").all()) {
        if (!(await img.isVisible())) continue;
        await img.scrollIntoViewIfNeeded();
        await expect(img).toHaveJSProperty("complete", true);
        expect(
          await img.evaluate((el: HTMLImageElement) => el.naturalWidth),
        ).toBeGreaterThan(0);
      }
      await page.evaluate(() => scrollTo({ top: 0, behavior: "instant" }));
      await page.screenshot({
        path: `output/${info.project.name}-${path === "/" ? "home" : path === "/about" ? "about" : path === "/work/altrex-gms" ? "tencio-gms" : "tencio-menu-hub"}.png`,
        fullPage: true,
      });
    }
  }
  await page.goto("/");
  await page.getByRole("link", { name: /^Explore my work/ }).click();
  await expect(page).toHaveURL(/\/work$/);
  await page
    .getByRole("link", { name: "Read the Tencio GMS case study" })
    .click();
  await expect(page.locator("h1")).toContainText("From client meetings");
  expect(errors).toEqual([]);
});
test("native product exploration and JavaScript-free reading", async ({
  browser,
}) => {
  const plain = await browser.newContext({
    javaScriptEnabled: false,
    reducedMotion: "reduce",
  });
  const reader = await plain.newPage();
  await reader.goto("/");
  await expect(reader.getByRole("heading", { level: 1 })).toContainText(
    "Engineering",
  );
  expect(
    await reader
      .locator("html")
      .evaluate((el) => getComputedStyle(el).scrollBehavior),
  ).toBe("auto");
  await reader.getByRole("radio", { name: "Gym operations" }).focus();
  await reader.keyboard.press("ArrowRight");
  await expect(
    reader.getByRole("radio", { name: "Café service" }),
  ).toBeChecked();
  await expect(
    reader.getByRole("link", { name: "Explore Menu Hub", exact: true }),
  ).toBeVisible();
  await expect(
    reader.getByRole("link", { name: "Explore GMS", exact: true }),
  ).not.toBeVisible();
  await expect(reader.locator(".preview-panel-cafe img")).toHaveJSProperty(
    "complete",
    true,
  );
  await reader.getByRole("link", { name: /^Explore my work/ }).click();
  await expect(reader.locator("h1")).toContainText("Ideas made");
  await reader
    .getByRole("link", { name: "Read the Tencio GMS case study" })
    .click();
  await reader
    .getByRole("link", { name: "Hardware change", exact: true })
    .click();
  await expect(reader).toHaveURL(/#hardware$/);
  await reader
    .getByText("Follow the membership workflow", { exact: true })
    .click();
  await expect(reader.locator(".workflow-details")).toHaveAttribute("open", "");
  await expect(reader.locator(".workflow-details")).toContainText(
    "Registration:",
  );
  await plain.close();
});
