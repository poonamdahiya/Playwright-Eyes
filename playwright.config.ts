import type { EyesFixture } from '@applitools/eyes-playwright/fixture';
import { defineConfig, devices } from '@playwright/test';

export default defineConfig<EyesFixture>({
  testDir: './tests',
  fullyParallel: true,
  reporter: '@applitools/eyes-playwright/reporter',
  use: {
    eyesConfig: {
      type: 'ufg',
      appName: 'Playwright Eyes Configuration Tutorial',
      browsersInfo: [
        {
          name: 'chrome',
          width: 1280,
          height: 720,
        },
        {
          name: 'firefox',
          width: 1280,
          height: 720,
        },
        {
          chromeEmulationInfo: {
            deviceName: 'Pixel 7',
            screenOrientation: 'portrait',
          },
        },
        {
          iosDeviceInfo: {
            deviceName: 'iPhone 14 Pro',
            screenOrientation: 'portrait',
          },
        },
      ],
    },
  },
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ],
});
