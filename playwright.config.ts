import { defineConfig } from "@playwright/test";
import { getFrameworkConfig } from "./src/framework/config/loadConfig";

const config = getFrameworkConfig();

export default defineConfig({
  globalSetup: "./src/framework/auth/globalSetup.ts",
  testDir: "./src/tests",
  testMatch: "*.spec.ts",
  timeout: config.timeout,
  retries: config.retryCount,
  fullyParallel: config.parallel,
  workers: config.maxWorkers,
  use: {
    baseURL: config.baseUrl,
    browserName: config.browser,
    headless: config.isHeadless,
    actionTimeout: config.defineConfigTiming.actionTimeout,
    navigationTimeout: config.defineConfigTiming.navigationTimeout,
    storageState: config.isLoginRequired ? config.storageStatePath : undefined,
    acceptDownloads: true,
    screenshot: config.screenshotOnFailure ? "only-on-failure" : "off",
    trace: config.traceOnFailure ? "retain-on-failure" : "off",
    video: "retain-on-failure",
  },
  reporter: [
    ["html", { open: "never", outputFolder: config.output.playwrightReport }],
    ["junit", { outputFile: `${config.output.results}/junit-report.xml` }],
    ["list"],
    ["./src/framework/reporting/webhookReporter.ts"],
    ["./src/framework/reporting/htmlTemplateReporter.ts"],
  ],
  outputDir: config.output.reports,
});
