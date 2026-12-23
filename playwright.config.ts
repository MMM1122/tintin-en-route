import { defineConfig } from "@playwright/test";

/** Plays the site in a real browser. Run `npm run build` first; the tests start the built site themselves. */
export default defineConfig({
  testDir: "tests/e2e",
  timeout: 60_000,
  expect: { timeout: 7_000 },
  fullyParallel: true,
  workers: 3,
  reporter: [["list"]],
  use: { baseURL: "http://localhost:3100", trace: "off" },
  webServer: { command: "npx next start -p 3100", url: "http://localhost:3100/about", reuseExistingServer: true },
  projects: [
    { name: "desktop", use: { viewport: { width: 1440, height: 810 } } },
    { name: "phone", use: { viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true } },
  ],
});
