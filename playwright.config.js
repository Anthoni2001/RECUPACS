// playwright.config.js
import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  use: {
    headless: false,
    ignoreHTTPSErrors: true, // necesario por certificado inseguro
    viewport: { width: 1280, height: 720 },
  },
  reporter: [
    ['list'],
    ['html', { outputFolder: 'playwright-report' }]
  ],
});
