import { defineConfig, devices } from '@playwright/test'

// Every page of the built site, at a phone's width and a desktop's, in light
// and dark, checked with axe (see tests/pages.spec.ts), and at 320px for
// reflow alone (tests/reflow.spec.ts). Run after `npm run build`: it serves
// build/client as Pages would.
const widths = { narrow: 400, wide: 1280 } as const
const schemes = ['light', 'dark'] as const

export default defineConfig({
  forbidOnly: !!process.env.CI,
  fullyParallel: true,
  projects: [
    ...Object.entries(widths).flatMap(([name, width]) =>
      schemes.map((colorScheme) => ({
        name: `${name}-${colorScheme}`,
        testMatch: 'pages.spec.ts',
        use: {
          ...devices['Desktop Chrome'],
          colorScheme,
          viewport: { height: 900, width },
        },
      })),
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
  use: { baseURL: 'http://localhost:4173' },
  webServer: {
    command: 'npm run preview -- --port 4173 --strictPort',
    reuseExistingServer: !process.env.CI,
    url: 'http://localhost:4173',
  },
})
