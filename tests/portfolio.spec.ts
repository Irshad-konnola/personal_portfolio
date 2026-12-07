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
    "/services",
    "/work/altrex-gms",
    "/work/tencio-menu-hub",
    "/work/bloom-space",
    "/work/mensclub",
    "/work/restaurant-pos",
    "/work/zearch",
    "/work/nadan-ai",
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
  test.setTimeout(60_000);
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  for (const path of [
    "/",
    "/work",
    "/about",
    "/tencio",
    "/contact",
    "/services",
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
    "Full-stack software",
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

test("navigation supports small screens, keyboard dismissal, and route changes", async ({
  page,
}) => {
  await page.goto("/");
  const compact = (page.viewportSize()?.width ?? 1440) <= 760;
  if (compact) {
    const trigger = page.getByRole("button", { name: "Toggle navigation" });
    const menu = page.getByRole("navigation", { name: "Mobile navigation" });
    await trigger.click();
    await expect(menu).toBeVisible();
    expect(
      (
        await new AxeBuilder({ page })
          .withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"])
          .analyze()
      ).violations,
    ).toEqual([]);
    await page.keyboard.press("Escape");
    await expect(menu).not.toBeVisible();
    await expect(trigger).toBeFocused();
    await trigger.click();
    await menu.getByRole("link", { name: "About", exact: true }).click();
    await expect(page).toHaveURL(/\/about$/);
    await expect(menu).not.toBeVisible();
    await trigger.click();
    await expect(
      menu.getByRole("link", { name: "About", exact: true }),
    ).toHaveAttribute("aria-current", "page");
  } else {
    const nav = page.getByRole("navigation", {
      name: "Main navigation",
      exact: true,
    });
    await nav.getByRole("link", { name: "About", exact: true }).click();
    await expect(page).toHaveURL(/\/about$/);
    await expect(
      nav.getByRole("link", { name: "About", exact: true }),
    ).toHaveAttribute("aria-current", "page");
  }
});

test("content reflows with enlarged text on a narrow phone", async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 900 });
  for (const path of [
    "/",
    "/about",
    "/contact",
    "/services",
    "/work/altrex-gms",
  ]) {
    await page.goto(path);
    await page.evaluate(() => document.fonts.ready);
    await page.evaluate(() => {
      document.documentElement.style.fontSize = "200%";
    });
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
      path,
    ).toBe(true);
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  }
});
