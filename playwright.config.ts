import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  // Directory where your test files are located
  testDir: './tests',

  // Run all tests in parallel
  fullyParallel: true,

  // Reporter to use. 'list' is a good default
  reporter: 'list',

  // Configure projects for major browsers
  projects: [
    // This is the project for your installed Google Chrome
    // {
    //   name: 'Google Chrome',
    //   use: {
    //     ...devices['Desktop Chrome'],
    //     channel: 'chrome',
    //   },
    // },

    // This project uses Playwright's default Chromium
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },

    // You can uncomment these if you need to test on Firefox or WebKit
    // {
    //   name: 'firefox',
    //   use: { ...devices['Desktop Firefox'] },
    // },
    // {
    //   name: 'webkit',
    //   use: { ...devices['Desktop Safari'] },
    // },
  ],
});