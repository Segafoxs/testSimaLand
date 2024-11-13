import { PlaywrightTestConfig } from "@playwright/test";
import path from "path";

const config: PlaywrightTestConfig = {
  timeout: 30 * 1000,
  testDir: path.join(__dirname, "src/tests"),
  outputDir: "test-results/",
  retries: 0,
  workers: 3,
  reporter: [["list"], ["html", { open: "never" }]],

  use: {
    headless: true,
    viewport: { width: 1440, height: 1080 },
    contextOptions: {
      ignoreHTTPSErrors: true,
    },
    baseURL: "https://www.sima-land.ru",
    screenshot: "only-on-failure",
    trace: "retry-with-trace",
  },
};

export default config;
