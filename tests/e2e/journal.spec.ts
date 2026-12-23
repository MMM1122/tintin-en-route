import { readFile } from "node:fs/promises";
import { begin, expect, saved, sheet, test } from "./helpers";

test("the journal keeps notes, exports them, and forgets only when asked twice", async ({ page }) => {
  await begin(page, { visited: ["newsroom", "bellhaven"], stamps: ["bellhaven"], eggs: ["wrong-number"], ciphers: ["caesar"] });
  await page.goto("/journal");
  await page.getByLabel("Name of bearer").fill("Ada");
  await page.getByRole("tab", { name: "Notes" }).click();
  await page.getByLabel("Notes to self").fill("The bench was wet.");
  await page.reload();
  await expect(page.getByLabel("Name of bearer")).toHaveValue("Ada");
  await page.getByRole("tab", { name: "Notes" }).click();
  await expect(page.getByLabel("Notes to self")).toHaveValue("The bench was wet.");

  const [file] = await Promise.all([page.waitForEvent("download"), page.getByText("Save it as a text file").click()]);
  const text = await readFile(await file.path(), "utf8");
  for (const part of ["Ada", "Bellhaven harbour", "Wrong Number", "The Letter for Train No. 9", "The bench was wet."]) expect(text).toContain(part);

  await page.emulateMedia({ media: "print" });
  await expect(page.locator(".print-only")).toBeVisible();
  await expect(page.getByRole("tablist")).toBeHidden();
  await page.emulateMedia({ media: "screen" });

  await page.getByText("Tear out the pages").click();
  await sheet(page).getByText("No, keep the journal").click();
  expect((await saved(page)).reporterName).toBe("Ada");
  await page.getByText("Tear out the pages").click();
  await sheet(page).getByText("Yes, tear them out").click();
  await expect(page).toHaveURL(/\/$/);
  expect((await saved(page)).notes).toBe("");
});

test("pages turn with the arrow keys", async ({ page }) => {
  await page.goto("/journal");
  await page.getByRole("tab", { name: "Passport" }).focus();
  await page.keyboard.press("ArrowRight");
  await expect(page.getByRole("tab", { name: "Places" })).toBeFocused();
  await expect(page.getByRole("tab", { name: "Places" })).toHaveAttribute("aria-selected", "true");
});
