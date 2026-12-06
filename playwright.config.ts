import { defineConfig, devices } from '@playwright/test';
import { existsSync } from 'fs';

// Load secrets (e.g. SAUCE_PASSWORD) from .env when running locally.
// In CI, set them as environment variables / repository secrets instead.
if (existsSync('.env')) process.loadEnvFile('.env');

const isCI = !!process.env.CI;

export default defineConfig({
  testDir: './tests',

  /* Run tests inside each file in parallel too. */
  fullyParallel: true,
  /* Fail the CI build if a test.only was accidentally left in the code. */
  forbidOnly: isCI,
  /* Retry failed tests on CI only (this is also what makes 'on-first-retry' traces work). */
  retries: isCI ? 2 : 0,
  /* Fewer parallel workers on CI for more stable runs. */
  workers: isCI ? 1 : undefined,

  reporter: [['html', { open: isCI ? 'never' : 'on-failure' }], ['list']],

  use: {
    baseURL: 'https://www.saucedemo.com/',
    /* SauceDemo marks elements with data-test="...", so page.getByTestId() uses that attribute. */
    testIdAttribute: 'data-test',
    screenshot: 'only-on-failure',
    /* Keep videos only for failed tests (recording every test is slow and uses a lot of disk). */
    video: 'retain-on-failure',
    /* Collect trace when retrying the failed test. See https://playwright.dev/docs/trace-viewer */
    trace: 'on-first-retry',
  },

  /* Configure projects for major browsers */
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
    { name: 'firefox', use: { ...devices['Desktop Firefox'] } },
    { name: 'webkit', use: { ...devices['Desktop Safari'] } },
  ],
});
