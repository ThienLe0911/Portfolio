import { defineConfig } from '@playwright/test';

// Chạy: npm run test:e2e   (tự build và khởi động server production ở cổng 3100).
// Dùng server có sẵn: E2E_BASE_URL=http://localhost:3000 npm run test:e2e
const PORT = 3100;
const baseURL = process.env.E2E_BASE_URL ?? `http://localhost:${PORT}`;

export default defineConfig({
  testDir: './tests',
  timeout: 90_000,
  expect: { timeout: 8_000 },
  fullyParallel: true,
  workers: 4,
  retries: 0,
  reporter: [['list'], ['json', { outputFile: 'results/report.json' }]],
  outputDir: 'test-results',
  use: { baseURL, headless: true },
  projects: [{ name: 'chromium', use: { browserName: 'chromium' } }],
  webServer: process.env.E2E_BASE_URL
    ? undefined
    : {
        command: `npm run build && npx next start -p ${PORT}`,
        cwd: '..',
        url: baseURL,
        reuseExistingServer: true,
        timeout: 300_000,
      },
});
