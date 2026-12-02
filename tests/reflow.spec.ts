import { expect, test } from '@playwright/test'

import { paths } from './paths'

// Every page at 320px, WCAG's reflow width (1.4.10), where nothing may be
// wider than the window. The full checks in pages.spec.ts run at 400px and
// 1280px; this pass only measures.

for (const path of paths) {
  test(`${path} reflows at 320px`, async ({ page }) => {
    await page.route('https://kansolabs.org/**', (route) => route.abort())
    await page.goto(path)
    await page.waitForLoadState('networkidle')
    await page.evaluate(() => document.fonts.ready)
    const overflow = await page.evaluate(
      () =>
        document.documentElement.scrollWidth -
        document.documentElement.clientWidth,
    )
    expect(overflow, 'nothing wider than the window').toBeLessThanOrEqual(0)
  })
}
