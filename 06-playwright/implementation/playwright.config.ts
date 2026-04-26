import { defineConfig } from '@playwright/test';
import path from 'path';

const demoPagePath = path.resolve(__dirname, 'demo-page.html');

export default defineConfig({
  testDir: './tests',
  use: {
    baseURL: `file:///${demoPagePath.replace(/\\/g, '/')}`,
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure'
  },
  reporter: [['html', { open: 'never' }]]
});
