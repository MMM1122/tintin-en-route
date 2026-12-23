import { begin, expect, putBack, saved, sheet, test, touch } from "./helpers";

test("the opening leads to the newsroom and remembers a name", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Walk faster" }).click();
  await page.getByRole("button", { name: "Open the Telegram" }).click();
  await page.getByLabel("Received by").fill("Ada");
  await page.getByRole("button", { name: "Go in" }).click();
  await expect(page).toHaveURL(/newsroom/);
  expect((await saved(page)).reporterName).toBe("Ada");
});

for (const [thing, url] of [["World map", "/atlas"], ["Filing cabinet", "/cases"], ["Radio", "/cipher-room"], ["Scientific notebook", "/laboratory"], ["Passport", "/journal"], ["Street door", "/bellhaven"]]) {
  test(`${thing} goes to ${url}`, async ({ page }) => {
    await page.goto("/newsroom");
    await touch(page, thing);
    await expect(page).toHaveURL(new RegExp(`${url}$`));
  });
}

test("the telegram boards the night train", async ({ page }) => {
  await page.goto("/newsroom");
  await touch(page, "Telegram");
  await sheet(page).getByRole("button", { name: "Board the night train" }).click();
  await expect(page).toHaveURL(/missing-telegram/);
});

test("sound settings are kept", async ({ page }) => {
  await page.goto("/newsroom");
  await page.getByRole("button", { name: /Sound is on/ }).click();
  await touch(page, "Gramophone");
  await sheet(page).locator("input[type=range]").first().fill("0.3");
  await page.reload();
  await expect(page.getByRole("button", { name: /Sound is off/ })).toBeVisible();
  await touch(page, "Gramophone");
  await expect(sheet(page).locator("input[type=range]").first()).toHaveValue("0.3");
});

test("everything in the room can be reached with the Tab key alone", async ({ page }) => {
  await page.goto("/newsroom");
  const wanted = new Set(await page.locator(".scene-svg [role=button], .scene-svg [role=link]").evaluateAll((all) => all.map((e) => e.getAttribute("aria-label")!.split(",")[0])));
  for (let i = 0; i < 60 && wanted.size; i++) {
    await page.keyboard.press("Tab");
    const label = await page.evaluate(() => document.activeElement?.getAttribute("aria-label")?.split(",")[0]);
    if (label) wanted.delete(label);
  }
  expect([...wanted]).toEqual([]);
});

test("the train, the ship and the aeroplane get there, with a stamp", async ({ page, isMobile }) => {
  await page.goto("/atlas");
  await touch(page, "The Whispering Observatory");
  const go = page.locator(isMobile ? ".lg\\:hidden .sheet" : "aside").getByRole("button").first();
  await go.click();
  await expect(sheet(page)).toContainText("Anything to declare?", { timeout: 15000 });
  await expect(page).toHaveURL(/observatory/, { timeout: 10000 });
  expect((await saved(page)).stamps).toContain("observatory");
});

test("places that are not finished say so", async ({ page, isMobile }) => {
  await page.goto("/atlas");
  for (const place of ["The Amber Desert", "The Clockwork Island"]) {
    await touch(page, place);
    await expect(page.locator(isMobile ? ".lg\\:hidden .sheet" : "aside")).toContainText("Not open yet");
  }
});

test("Bellhaven has people in it", async ({ page }) => {
  await begin(page, {});
  await page.goto("/bellhaven");
  await touch(page, "A parcel");
  await sheet(page).locator(".btn:not(.btn-plain)").click();
  await putBack(page);
  await touch(page, "Captain Marlow");
  await sheet(page).getByRole("button", { name: "Go on, Captain" }).click();
  await putBack(page);
});
