import {
  defineConfig,
  devices,
  type PlaywrightTestOptions,
} from '@playwright/test'

// Every page of the built site, at a phone's width and a desktop's, in light
// and dark, in the base and in the sample product colour, checked with axe
// (see tests/pages.spec.ts), and at 320px for reflow alone
// (tests/reflow.spec.ts). Run after `npm run build`: it serves build/client
// as Pages would.
const baseURL = 'http://localhost:4173'
const widths = { narrow: 400, wide: 1280 } as const
const schemes = ['light', 'dark'] as const

// The sample is the reader's choice in the product switch, kept where the
// switch keeps it (app/appearance.ts), so every page opens in it.
const products: Record<string, PlaywrightTestOptions['storageState']> = {
  base: undefined,
  violet: {
    cookies: [],
    origins: [
      {
        localStorage: [
          {
            name: 'kanso-appearance',
            value: JSON.stringify({ product: 'violet', scheme: 'system' }),
          },
        ],
        origin: baseURL,
      },
    ],
  },
}

export default defineConfig({
  forbidOnly: !!process.env.CI,
  fullyParallel: true,
  projects: [
    ...Object.entries(widths).flatMap(([name, width]) =>
      schemes.flatMap((colorScheme) =>
        Object.entries(products).map(([product, storageState]) => ({
          name: `${name}-${colorScheme}${product === 'base' ? '' : `-${product}`}`,
          testMatch: 'pages.spec.ts',
          use: {
            ...devices['Desktop Chrome'],
            colorScheme,
            storageState,
            viewport: { height: 900, width },
          },
        })),
      ),
    ),
    // WCAG's reflow width, measured only (tests/reflow.spec.ts).
    {
      name: 'reflow',
      testMatch: 'reflow.spec.ts',
      use: {
        ...devices['Desktop Chrome'],
        viewport: { height: 640, width: 320 },
      },
    },
  ],
  reporter: process.env.CI ? 'github' : 'list',
  testDir: 'tests',
  use: { baseURL },
  webServer: {
    command: 'npm run preview -- --port 4173 --strictPort',
    reuseExistingServer: !process.env.CI,
    url: baseURL,
  },
})
