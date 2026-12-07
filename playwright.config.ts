import { defineConfig } from '@playwright/test';

const PORT = 3100;

/** Desktop and mobile match the Figma frames (1920 and 390 wide). */
export default defineConfig({
  testDir: 'tests',
  testMatch: '**/*.spec.ts',
  fullyParallel: true,
  reporter: [['list']],
  use: {
    baseURL: `http://localhost:${PORT}`,
    // every test browser is a first visit: switch the loading screen off (tests/loading.spec.ts turns it back on)
    storageState: { cookies: [], origins: [{ origin: `http://localhost:${PORT}`, localStorage: [{ name: 'site-loading-off', value: '1' }] }] },
  },
  projects: [
    { name: 'desktop', use: { viewport: { width: 1920, height: 1080 } } },
    { name: 'mobile', use: { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true } },
  ],
  webServer: {
    command: `npx next dev -p ${PORT}`,
    url: `http://localhost:${PORT}/components`,
    reuseExistingServer: true,
    timeout: 120_000,
  },
});
