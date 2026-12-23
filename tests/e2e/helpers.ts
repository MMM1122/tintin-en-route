import { expect, test as base, type Page } from "@playwright/test";
import { freshProgress, type ProgressState } from "../../src/store/progress";

export const PROGRESS = "world-is-a-clue:progress";

/** Every test fails if the page logs an error or throws. */
export const test = base.extend<{ quiet: void }>({
  quiet: [async ({ page }, use) => {
    const problems: string[] = [];
    page.on("console", (m) => { if (m.type() === "error") problems.push(m.text()); });
    page.on("pageerror", (e) => problems.push(e.message));
    await use();
    expect(problems).toEqual([]);
  }, { auto: true }],
});
export { expect };

/** Something in the picture, used the way a keyboard uses it. Also proves it can be reached and named. */
export async function touch(page: Page, label: string) {
  const thing = page.locator(`.scene-svg [aria-label^="${label}"]`).first();
  await thing.focus();
  await page.keyboard.press("Enter");
}
export const sheet = (page: Page) => page.locator("dialog[open]");
export async function putBack(page: Page) {
  await page.keyboard.press("Escape");
  await expect(sheet(page)).toHaveCount(0);
}
export const saved = (page: Page): Promise<ProgressState> =>
  page.evaluate((k) => JSON.parse(localStorage.getItem(k) ?? "{}").state, PROGRESS);

/** Start from a given point in the adventure. Runs once, so later reloads keep what the player did. */
export async function begin(page: Page, patch: Partial<ProgressState>) {
  const state = { ...freshProgress(), ...patch };
  await page.addInitScript(([k, v]) => { if (!localStorage.getItem(k)) localStorage.setItem(k, v); }, [PROGRESS, JSON.stringify({ state, version: 1 })]);
}
