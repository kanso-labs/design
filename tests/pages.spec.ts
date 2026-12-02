import AxeBuilder from '@axe-core/playwright'
import { expect, test } from '@playwright/test'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'

// Every page the sitemap lists, and the not-found page, against WCAG 2.2 AA
// as axe checks it, with nothing wider than the window and nothing logged as
// an error. One page of each kind is photographed into test-results/pages.

const sitemap = readFileSync(
  join(import.meta.dirname, '..', 'build', 'client', 'sitemap.xml'),
  'utf8',
)
const paths = [
  ...[
    ...sitemap.matchAll(
      /<loc>https:\/\/design\.kansolabs\.org\/([^<]*)<\/loc>/g,
    ),
  ].map((match) => `/${match[1]}`),
  '/404',
]

const kinds: Record<string, string> = {
  '/': 'home',
  '/404': 'not-found',
  '/components': 'components',
  '/components/button': 'component',
  '/components/status-mark': 'component-designed',
  '/foundations': 'section',
  '/foundations/colour': 'guide',
  '/foundations/product-colours': 'product-colours',
  '/implementation/kanso-ui': 'library',
  '/privacy': 'privacy',
  '/tokens/colour': 'tokens-colour',
  '/tokens/typography': 'tokens-typography',
}

for (const path of paths) {
  test(`${path} passes`, async ({ page }, info) => {
    const errors: string[] = []
    page.on('console', (message) => {
      if (message.type() === 'error') errors.push(message.text())
    })
    page.on('pageerror', (error) => errors.push(error.message))
    // The analytics script is kansolabs.org's and sends nothing from here;
    // the test does not depend on the network.
    await page.route('https://kansolabs.org/**', (route) => route.abort())

    const response = await page.goto(path)
    expect(response?.status()).toBeLessThan(path === '/404' ? 500 : 400)
    await page.waitForLoadState('networkidle')
    await page.evaluate(() => document.fonts.ready)

    const overflow = await page.evaluate(
      () =>
        document.documentElement.scrollWidth -
        document.documentElement.clientWidth,
    )
    expect(overflow, 'nothing wider than the window').toBeLessThanOrEqual(0)

    const results = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
      .analyze()
    expect(
      results.violations.map(
        (violation) =>
          `${violation.id}: ${violation.nodes.map((node) => node.target.join(' ')).join(', ')}`,
      ),
    ).toEqual([])

    expect(
      errors.filter(
        (error) =>
          !error.includes('kansolabs.org') && !error.includes('ERR_FAILED'),
      ),
    ).toEqual([])

    if (kinds[path]) {
      await page.screenshot({
        fullPage: true,
        path: join(
          'test-results',
          'pages',
          `${kinds[path]}-${info.project.name}.png`,
        ),
      })
    }
  })
}
