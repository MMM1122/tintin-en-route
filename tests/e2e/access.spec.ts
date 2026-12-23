import AxeBuilder from "@axe-core/playwright";
import { evidenceOrder } from "../../src/content/cases/missing-telegram";
import { allSymbols, freshProgress } from "../../src/store/progress";
import { begin, expect, sheet, test, touch } from "./helpers";

/**
 * One rule is set aside inside the pictures only: that a control's name must contain its visible text.
 * There the "visible text" is lettering in the drawing (a cipher wheel shows 52 letters), not a label.
 */
const audit = async (page: Parameters<typeof touch>[0]) => {
  const { violations } = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"]).analyze();
  return violations
    .map((v) => (v.id === "label-content-name-mismatch" ? { ...v, nodes: v.nodes.filter((n) => !n.html.startsWith('<g class="hot"')) } : v))
    .filter((v) => v.nodes.length)
    .map((v) => `${v.id}: ${v.nodes.slice(0, 3).map((n) => n.html.slice(0, 140)).join(" | ")}`);
};

for (const path of ["/", "/newsroom", "/atlas", "/bellhaven", "/cases", "/cases/missing-telegram", "/cipher-room", "/laboratory", "/observatory", "/journal", "/about", "/unmapped"]) {
  test(`${path} passes an automated WCAG AA audit`, async ({ page }) => {
    await begin(page, { symbols: allSymbols, visited: ["newsroom", "bellhaven"], stamps: ["bellhaven"], eggs: ["wrong-number"], ciphers: ["morse"] });
    await page.goto(path);
    await page.waitForTimeout(700);
    expect(await audit(page)).toEqual([]);
  });
}

const sheets: [string, string[]][] = [
  ["/newsroom", ["Telegram", "Newspaper", "Gramophone", "Office clock", "Desk drawer", "Pip’s basket"]],
  ["/cipher-room", ["The receiver", "A brass cipher", "A square of", "Professor Finch"]],
  ["/laboratory", ["The dancing", "The mysterious", "The impossible", "The illusion", "A jar"]],
];
for (const [path, things] of sheets) {
  test(`${path}: what opens there passes too`, async ({ page }) => {
    await page.goto(path);
    for (const thing of things) {
      await touch(page, thing);
      await expect(sheet(page)).toBeVisible();
      await page.waitForTimeout(700);
      expect(await audit(page), thing).toEqual([]);
      await page.keyboard.press("Escape");
      await page.waitForTimeout(200);
    }
  });
}

test("the evidence board, a witness, the ending and the reflection pass", async ({ page }) => {
  const fresh = freshProgress().case001;
  const events = evidenceOrder.map((ref, t) => ({ t, type: "evidence.found" as const, ref }));
  await begin(page, {
    events: [...events, { t: 99, type: "question.reframed", ref: "ever-aboard", value: "open" }, { t: 100, type: "theory.filed", ref: "h-courier", value: "accepted" }],
    case001: { ...fresh, opened: true, found: evidenceOrder, inspected: evidenceOrder, framing: "ever-aboard", framingHistory: ["who-stole", "ever-aboard"], links: [{ evidence: "door", hypothesis: "h-key", stance: "contradicts" }] },
  });
  await page.goto("/cases/missing-telegram");
  await touch(page, "Edmund Lisle");
  await page.waitForTimeout(500);
  expect(await audit(page), "witness").toEqual([]);
  await page.keyboard.press("Escape");
  await page.locator("nav[aria-label='Train No. 9']").getByText("Evidence board").click();
  await page.waitForTimeout(500);
  expect(await audit(page), "board").toEqual([]);
  await page.locator('[data-card="stamp"]').click();
  await page.waitForTimeout(300);
  expect(await audit(page), "card in hand").toEqual([]);
  await page.goto("/how-did-you-think");
  await page.waitForTimeout(300);
  expect(await audit(page), "reflection").toEqual([]);
  await page.evaluate((k) => { const s = JSON.parse(localStorage.getItem(k)!); s.state.case001.solved = true; localStorage.setItem(k, JSON.stringify(s)); }, "world-is-a-clue:progress");
  await page.goto("/cases/missing-telegram");
  await page.waitForTimeout(1200);
  expect(await audit(page), "ending").toEqual([]);
});

test("the observatory's instruments pass", async ({ page }) => {
  await begin(page, { observatory: { ...freshProgress().observatory, period: true, figures: 4, predicted: true, predictions: ["8:13"] } });
  await page.goto("/observatory");
  for (const thing of ["The dish", "Inside", "Professor Finch"]) {
    await touch(page, thing);
    await page.waitForTimeout(700);
    expect(await audit(page), thing).toEqual([]);
    await page.keyboard.press("Escape");
    await page.waitForTimeout(200);
  }
});
