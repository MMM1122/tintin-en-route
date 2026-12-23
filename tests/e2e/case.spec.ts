import type { Page } from "@playwright/test";
import { expect, putBack, saved, sheet, test, touch } from "./helpers";

const walk = (page: Page, to: string) => page.locator("nav[aria-label='Train No. 9']").getByText(to, { exact: false }).click();
async function talk(page: Page, who: string, ...questions: string[]) {
  await touch(page, who);
  for (const q of questions) await sheet(page).getByRole("button", { name: q }).first().click();
  await putBack(page);
}
async function look(page: Page, what: string) {
  await touch(page, what);
  const spots = sheet(page).locator(".btn[aria-pressed]");
  await expect(spots.first()).toBeVisible();
  for (let i = 0; i < await spots.count(); i++) await spots.nth(i).click();
  await putBack(page);
}
async function tie(page: Page, card: string, theory: string, side: "Supports" | "Contradicts") {
  await page.locator(`[data-card="${card}"]`).click();
  await page.locator("aside li", { hasText: theory }).getByText(side).click();
  await page.getByText("Put it back").click();
}
const theory = (page: Page, text: string) => page.locator("article", { hasText: text });

test("the missing telegram, from the platform to the front page", async ({ page }) => {
  test.setTimeout(120_000);
  await page.goto("/cases/missing-telegram");
  await page.getByText("Board the train").click();

  await talk(page, "Edmund Lisle", "What happened");
  await look(page, "The envelope left behind");
  await look(page, "The briefcase");
  await look(page, "The compartment door and window");
  await walk(page, "Corridor");
  await talk(page, "Anselm Brandt", "lights go out");
  await talk(page, "Ilse Varga", "tunnel");
  await look(page, "A small black case on the floor");
  await talk(page, "Captain Marlow", "What did you see");
  await walk(page, "Mail van");
  await talk(page, "Bruno Tack", "board", "envelope look");
  await look(page, "The delivery manifest");
  await look(page, "A notice nobody reads");
  await touch(page, "The telegraph key");
  await sheet(page).getByText("Did the courier collect").click();
  await sheet(page).getByText("picture of the register").click();
  await sheet(page).getByText("Examine the page").click({ timeout: 10000 });
  await sheet(page).getByText("The smudged stamp").click();
  for (let i = 0; i < 8; i++) await sheet(page).locator("ol button").nth(i).click();
  await putBack(page);
  const found = (await saved(page)).case001.found;
  expect([...found].sort()).toEqual(["acrostic", "blackout", "briefcase", "clerk", "clicks", "door", "envelope", "lisle", "manifest", "marlow", "music-case", "register", "rule12", "sighting", "slide", "stamp"]);

  // A theft does not survive the editor.
  await walk(page, "Evidence board");
  await tie(page, "lisle", "Someone with", "Supports");
  await tie(page, "door", "Someone with", "Contradicts");
  await tie(page, "clicks", "Someone with", "Supports");
  await theory(page, "Someone with").getByText("File this story").click();
  await sheet(page).getByText("Send it down the wire").click();
  await expect(sheet(page)).toContainText(/STOP/);
  await putBack(page);
  expect((await saved(page)).case001.solved).toBe(false);

  // Nothing says so out loud, but the question is what has to change.
  await page.getByText("Is that the right question?").click();
  await sheet(page).getByText("Was the telegram ever on the train?").click();
  await putBack(page);
  await theory(page, "The courier is lying").getByText("Revise").click();
  await sheet(page).locator("input.field").fill("The real telegram never left Bellhaven");
  await sheet(page).getByText("was never on the train").click();
  await sheet(page).getByText("Revise the theory").click();
  for (const card of ["rule12", "stamp", "manifest"]) await tie(page, card, "never left", "Supports");
  await theory(page, "never left Bellhaven").getByText("File this story").click();
  await sheet(page).getByText("Send it down the wire").click();
  await page.getByText("Tell it from the beginning").click();
  await expect(page.locator("main")).toContainText("You were looking for a thief.");
  expect((await saved(page)).case001.solved).toBe(true);

  await page.reload();
  await expect(page.locator("main")).toContainText("You were looking for a thief.");
  await page.goto("/how-did-you-think");
  await expect(page.locator("main")).toContainText("You questioned the question");
  await expect(page.locator("main")).toContainText("1 theory rewritten");
});
