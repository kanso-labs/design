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
  '/foundations/motion': 'motion',
  '/patterns/the-now': 'pattern',
  '/resources/kanso-ui': 'library',
  '/privacy': 'privacy',
  '/tokens': 'tokens',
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
    // A Material Symbols glyph is a ligature, so axe measures it as text, at
    // 4.5:1. It is an icon, every one beside the words it stands for, so it
    // is held to the 3:1 of a graphic instead (WCAG 1.4.11). Nothing else is
    // let off.
    const icon = /^<span[^>]*class="[^"]*\b(k-icon|icon)\b/
    // The same ligatures read to axe as a control's visible label, so it
    // finds an icon button named "Clear search" whose label is "close". WCAG
    // 2.5.3 asks that the words a reader sees be in the name, so that is
    // checked here instead: every word left once the aria-hidden parts are
    // taken out must be in the aria-label.
    const labelInName = (html: string) => {
      const name = /aria-label="([^"]*)"/.exec(html)?.[1]?.toLowerCase()
      if (name === undefined) return false
      const seen = html
        .replace(/<span[^>]*aria-hidden="true"[^>]*>[^<]*<\/span>/g, ' ')
        .replace(/<[^>]*>/g, ' ')
        .toLowerCase()
      return (seen.match(/[\p{L}\p{N}][\p{L}\p{N},.]*/gu) ?? []).every((word) =>
        name.includes(word),
      )
    }
    const failures = results.violations
      .map((violation) => ({
        ...violation,
        nodes: violation.nodes.filter((node) =>
          violation.id === 'color-contrast'
            ? !icon.test(node.html) ||
              Number(node.any[0]?.data?.contrastRatio ?? 0) < 3
            : violation.id !== 'label-content-name-mismatch' ||
              !labelInName(node.html),
        ),
      }))
      .filter((violation) => violation.nodes.length)
    expect(
      failures.map(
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

      // The same page in Daily's colours, as the product switch sets them.
      await page.evaluate(() =>
        localStorage.setItem(
          'kanso-appearance',
          JSON.stringify({ product: 'daily', scheme: 'system' }),
        ),
      )
      await page.reload()
      await page.screenshot({
        fullPage: true,
        path: join(
          'test-results',
          'pages',
          `${kinds[path]}-${info.project.name}-daily.png`,
        ),
      })
    }
  })
}
