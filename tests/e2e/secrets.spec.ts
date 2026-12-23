import type { Page } from "@playwright/test";
import type { EggId } from "../../src/content/types";
import { allSymbols } from "../../src/store/progress";
import { begin, expect, saved, sheet, test, touch } from "./helpers";

const discovered = (page: Page, egg: EggId) => expect.poll(async () => (await saved(page))?.eggs ?? []).toContain(egg);

test("the country that is not there", async ({ page }) => {
  await page.goto("/atlas");
  await touch(page, "An empty stretch of sea");
  await discovered(page, "impossible-country");
});
test("Pip's collection", async ({ page }) => {
  await page.goto("/newsroom");
  await touch(page, "Pip’s basket");
  await page.keyboard.press("Escape");
  await discovered(page, "pip-collection");
});
test("tomorrow's newspaper", async ({ page }) => {
  await page.goto("/newsroom");
  await touch(page, "Newspaper");
  await sheet(page).getByRole("button", { name: /corner of the page/ }).click();
  await discovered(page, "tomorrow-paper");
});
test("invisible ink, by lamp and arrow keys", async ({ page }) => {
  await page.goto("/newsroom");
  await touch(page, "Desk drawer");
  await sheet(page).getByRole("application").focus();
  for (let i = 0; i < 12; i++) await page.keyboard.press("ArrowUp");
  await discovered(page, "invisible-ink");
});
test("midnight, by persuading the clock", async ({ page }) => {
  await page.goto("/newsroom");
  await touch(page, "Office clock");
  await sheet(page).locator("input[type=range]").fill("720");
  await sheet(page).getByText("Let go").click();
  await discovered(page, "midnight-visitor");
});
test("midnight, by the real clock", async ({ page }) => {
  await page.clock.install({ time: new Date(2027, 0, 5, 0, 20) });
  await page.goto("/newsroom");
  await page.clock.runFor(2000);
  await discovered(page, "midnight-visitor");
});
test("the bottom drawer, from the keyboard", async ({ page }) => {
  await page.goto("/about");
  await page.waitForTimeout(500);
  for (const k of ["ArrowUp", "ArrowUp", "ArrowDown", "ArrowDown", "ArrowLeft", "ArrowRight", "ArrowLeft", "ArrowRight", "b", "a"]) await page.keyboard.press(k);
  await expect(sheet(page)).toContainText("could not bear to burn");
  await discovered(page, "konami-archive");
});
test("the bottom drawer, by touch", async ({ page }) => {
  await page.goto("/cases");
  await touch(page, "The bottom drawer");
  await sheet(page).getByText("Feel along").click();
  for (const k of ["Up", "Up", "Down", "Down", "Left", "Right", "Left", "Right", "B", "A"]) await sheet(page).getByRole("button", { name: k, exact: true }).click();
  await discovered(page, "konami-archive");
});
test("clearly a lamp", async ({ page }) => {
  await page.goto("/newsroom");
  for (let i = 0; i < 7; i++) await touch(page, "Lamp");
  await discovered(page, "fourth-wall");
  await touch(page, "Newspaper");
  await expect(sheet(page)).toContainText("Local Reporter Continues Investigating Object That Is Clearly a Lamp");
});
test("wrong number", async ({ page }) => {
  await page.goto("/newsroom");
  await touch(page, "Telephone");
  await discovered(page, "wrong-number");
});

test("six marks, one map", async ({ page }) => {
  for (const [path, i] of [["/newsroom", 1], ["/bellhaven", 2], ["/cipher-room", 3], ["/laboratory", 4], ["/observatory", 5]] as const) {
    await page.goto(path);
    await touch(page, "A small scratched mark");
    await expect.poll(async () => (await saved(page)).symbols.length).toBe(i);
  }
  await page.goto("/unmapped");
  await expect(page.locator("main")).toContainText("5 of 6 marks");
  await page.goto("/cases/missing-telegram");
  await page.getByText("Board the train").click();
  await page.locator("nav[aria-label='Train No. 9']").getByText("Corridor").click();
  await touch(page, "A small scratched mark");
  await expect.poll(async () => (await saved(page)).symbols.length).toBe(6);
});

test("the unmapped territory ends with a question", async ({ page }) => {
  await begin(page, { symbols: allSymbols });
  await page.goto("/unmapped");
  for (let i = 0; i < 6; i++) await touch(page, "Press ");
  await discovered(page, "final-secret");
  await expect(page.locator("main")).toContainText("Stay curious.");
  await page.getByLabel(/what would you like to know next/).fill("Who posts the Postmaster’s letters?");
  await page.getByRole("button", { name: "Write it on the map" }).click();
  await page.goto("/journal");
  await page.getByRole("tab", { name: "Notes" }).click();
  await expect(page.locator("main")).toContainText("Who posts the Postmaster’s letters?");
});
