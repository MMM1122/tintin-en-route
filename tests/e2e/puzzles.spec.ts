import { expect, putBack, saved, sheet, test, touch } from "./helpers";

test("Morse: read it, answer it, and send a reply on the key", async ({ page }) => {
  await page.goto("/cipher-room");
  await touch(page, "The receiver");
  await sheet(page).locator("input[type=range]").first().fill("63");
  await sheet(page).getByText("Print the tape without sound").click();
  await page.locator("#morse-answer").fill("look twice");
  await page.keyboard.press("Enter");
  for (const w of [".--", "....", "---"]) {
    for (const m of w) await sheet(page).getByRole("button", { name: m === "." ? "Dot" : "Dash", exact: true }).click();
    if (w !== "---") await sheet(page).getByText("Next letter").click();
  }
  await expect.poll(async () => (await saved(page)).ciphers).toContain("morse");
});

test("Caesar: nine clicks of the wheel", async ({ page }) => {
  await page.goto("/cipher-room");
  await touch(page, "A brass cipher");
  for (let i = 0; i < 9; i++) {
    expect((await saved(page)).ciphers).not.toContain("caesar");
    await sheet(page).getByText("On one").click();
  }
  await expect.poll(async () => (await saved(page)).ciphers).toContain("caesar");
});

test("Vigenère: the keyword from the small ads", async ({ page }) => {
  await page.goto("/cipher-room");
  await touch(page, "A square of");
  await sheet(page).locator("input.field").first().fill("ORCHARD");
  expect((await saved(page)).ciphers).not.toContain("vigenere");
  await sheet(page).locator("input.field").first().fill("LANTERN");
  await expect.poll(async () => (await saved(page)).ciphers).toContain("vigenere");
});

test("Laboratory: four experiments and a jar", async ({ page }) => {
  await page.goto("/laboratory");
  await touch(page, "The dancing");
  await sheet(page).getByText("Pause").click();
  await putBack(page);
  await touch(page, "The mysterious");
  await sheet(page).locator("input[type=range]").nth(0).fill("3");
  await putBack(page);
  await touch(page, "The impossible");
  await sheet(page).getByText("Lever: up").click();
  await sheet(page).getByText("Valve: shut").click();
  for (const [i, v] of ["0", "1", "2", "3", "2"].entries()) await sheet(page).locator("select").nth(i).selectOption(v);
  await sheet(page).getByText("Hand her the plan").click();
  await putBack(page);
  await touch(page, "The illusion");
  await sheet(page).locator("input[type=range]").fill("-1");
  await putBack(page);
  await expect.poll(async () => (await saved(page)).experiments.length).toBe(4);
  await touch(page, "A jar");
  await expect.poll(async () => (await saved(page)).eggs).toContain("failed-inventions");
});

test("Observatory: find the beat, predict the next figure, and climb the roof", async ({ page }) => {
  await page.goto("/observatory");
  await touch(page, "The dish");
  await sheet(page).locator("input[type=range]").first().fill("6.4");
  await sheet(page).getByText("That is its beat").click();
  await putBack(page);
  await touch(page, "Inside");
  const freq = sheet(page).locator("input[type=range]");
  for (const [a, b] of [[1, 2], [2, 3], [3, 5], [5, 8]]) {
    await freq.nth(0).fill(String(a));
    await freq.nth(1).fill(String(b));
    await sheet(page).getByText("Lay it on top").click();
  }
  await sheet(page).getByText("Write it in the log").click();
  expect((await saved(page)).observatory.predicted).toBe(false);
  await freq.nth(0).fill("8");
  await freq.nth(1).fill("13");
  await sheet(page).getByText("Write it in the log").click();
  await page.locator("#pulse-answer").fill("stay curious");
  await page.keyboard.press("Enter");
  await expect.poll(async () => (await saved(page)).observatory.message).toBe(true);
  await putBack(page);
  await touch(page, "Professor Finch");
  for (const t of ["The star Vesperine is sending", "The rising of Vesperine", "The town clock at nine", "The wind on the summit", "keeps clock time"]) await sheet(page).getByText(t).first().click();
  await sheet(page).getByText("Climb up to the roof").click();
  await expect.poll(async () => (await saved(page)).observatory.solved).toBe(true);
});
