import { allSymbols } from "../../src/store/progress";
import { begin, expect, test } from "./helpers";

const pages = [
  "/", "/newsroom", "/atlas", "/bellhaven", "/cases", "/cases/missing-telegram", "/cipher-room", "/laboratory",
  "/observatory", "/journal", "/how-did-you-think", "/unmapped", "/about",
];

for (const path of pages) {
  test(`${path} opens, has a heading and fits the screen`, async ({ page }) => {
    const answer = await page.goto(path);
    expect(answer?.status()).toBe(200);
    await expect(page.locator("h1").first()).toBeAttached();
    await expect(page).toHaveTitle(/World Is a Clue/i);
    expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBeLessThanOrEqual(0);
    const unnamed = await page.locator("button, a, [role=button], [role=link], input, textarea, select").evaluateAll((all) =>
      all.filter((e) => !(e.getAttribute("aria-label") || e.textContent?.trim() || (e as HTMLInputElement).labels?.length)).map((e) => e.outerHTML.slice(0, 120)));
    expect(unnamed).toEqual([]);
  });
}

test("no link leads nowhere", async ({ page, request }) => {
  await begin(page, { symbols: allSymbols, visited: ["newsroom", "bellhaven"] });
  const links = new Set<string>();
  for (const path of pages) {
    await page.goto(path);
    const satchel = page.getByRole("button", { name: "Satchel" });
    if (await satchel.count()) await satchel.click();
    for (const href of await page.locator("a[href^='/']").evaluateAll((all) => all.map((a) => a.getAttribute("href")!))) links.add(href);
  }
  expect(links.size).toBeGreaterThan(8);
  for (const href of links) expect((await request.get(href)).status(), href).toBe(200);
});

test("a wrong address gets a drawn page and a way back", async ({ request }) => {
  const answer = await request.get("/atlantis");
  expect(answer.status()).toBe(404);
  expect(await answer.text()).toContain("The map stops here");
});

test.describe("with reduced motion", () => {
  test.use({ contextOptions: { reducedMotion: "reduce" } });
  test("the opening goes straight to the door and nothing loops", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByRole("button", { name: "Open the Telegram" })).toBeVisible({ timeout: 9000 });
    await page.goto("/newsroom");
    await page.waitForTimeout(600);
    const moving = await page.evaluate(() => document.getAnimations().filter((a) => a.playState === "running" && Number(a.effect?.getComputedTiming().iterations) > 1).length);
    expect(moving).toBe(0);
  });
});

test("no sound is made before a person touches the page", async ({ page }) => {
  await page.addInitScript(() => {
    const Real = window.AudioContext;
    (window as unknown as { made: number }).made = 0;
    window.AudioContext = class extends Real { constructor(...a: ConstructorParameters<typeof Real>) { super(...a); (window as unknown as { made: number }).made++; } };
  });
  await page.goto("/newsroom");
  await page.waitForTimeout(1200);
  expect(await page.evaluate(() => (window as unknown as { made: number }).made)).toBe(0);
  await page.keyboard.press("Tab");
  await expect.poll(() => page.evaluate(() => (window as unknown as { made: number }).made)).toBe(1);
});
