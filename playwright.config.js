const { defineConfig } = require('@playwright/test');
const { env } = require('./src/config/env');

module.exports = defineConfig({
  timeout: 45_000,
  retries: 0,
  use: {
    baseURL: env.baseUrl,
    headless: env.headless,
    screenshot: 'only-on-failure',
    trace: 'retain-on-failure',
    video: 'retain-on-failure'
  },
  reporter: [['html', { outputFolder: 'reports/playwright-report', open: 'never' }]]
});
