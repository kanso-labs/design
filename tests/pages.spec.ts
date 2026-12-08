import AxeBuilder from '@axe-core/playwright'
import { expect, test } from '@playwright/test'
import { join } from 'node:path'

import { paths } from './paths'

// Every page the sitemap lists, and the not-found page, against WCAG 2.2 AA
// and axe's best practices, with nothing wider than the window, every icon
// drawn as its glyph and nothing logged as an error, in the base and in the
// sample product colour (playwright.config.ts). One page of each kind is
// photographed into test-results/pages, in each.

// Best-practice rules a page is let off, each with its reason.
const allowed: Record<string, string[]> = {
  // The brand book's own table leaves its first header empty; the copy stays
  // as its source has it, and the fix is the source's.
  '/foundations/layout-and-density': ['empty-table-header'],
}

/** Whether the element axe reports opens with an icon's exact class. */
const ICON = /(?:^|\s)(?:k-icon|icon)(?:\s|$)/
const classOf = (html: string) =>
  /^<[a-z]+\b[^>]*\bclass="([^"]*)"/.exec(html)?.[1] ?? ''
const isIcon = (html: string) => ICON.test(classOf(html))
/** An icon, or an avatar's initials: a picture, not a word of the label. */
const GRAPHIC = /(?:^|\s)(?:k-icon|icon|k-avatar)(?:\s|$)/

const words = (text: string) =>
  text.toLowerCase().match(/[\p{L}\p{N}]+/gu) ?? []

const kinds: Record<string, string> = {
  '/': 'home',
  '/404': 'not-found',
  '/brand': 'brand',
  '/brand/logo': 'brand-logo',
  '/brand/clear-space': 'brand-clear-space',
  '/brand/icons': 'brand-icons',
  '/brand/colour': 'brand-colour',
  '/brand/type': 'brand-type',
  '/brand/usage': 'brand-usage',
  '/brand/products': 'brand-products',
  '/brand/downloads': 'brand-downloads',
  '/components': 'components',
  '/components/button': 'component',
  '/components/inline-alert': 'component-without-example',
  '/foundations': 'section',
  '/foundations/colour': 'guide',
  '/foundations/product-colours': 'product-colours',
  '/foundations/motion': 'motion',
  '/patterns/spotlight': 'pattern',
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

    // An icon left out of the build's cut of Material Symbols, or missing
    // from the font, draws as its name in letters, far wider than a glyph.
    const unsubset: string[] = []
    for (const frame of page.frames()) {
      unsubset.push(
        ...(await frame.evaluate(() =>
          [...document.querySelectorAll<HTMLElement>('.icon, .k-icon')]
            .filter((icon) => {
              const { width } = icon.getBoundingClientRect()
              const size = parseFloat(getComputedStyle(icon).fontSize)
              return width > 0 && width > size * 1.5
            })
            .map((icon) => icon.textContent ?? ''),
        )),
      )
    }
    expect(unsubset, 'every icon drawn as its glyph').toEqual([])

    const results = await new AxeBuilder({ page })
      .withTags([
        'wcag2a',
        'wcag2aa',
        'wcag21a',
        'wcag21aa',
        'wcag22aa',
        'best-practice',
      ])
      .disableRules(allowed[path] ?? [])
      .analyze()

    // Contrast axe could not decide, over an image or a gradient, say, is
    // listed with the run for a person to look at.
    const undecided = results.incomplete
      .filter((result) => result.id === 'color-contrast')
      .flatMap((result) => result.nodes.map((node) => node.target.join(' ')))
    if (undecided.length) {
      info.annotations.push({
        description: undecided.join(', '),
        type: 'contrast to check by eye',
      })
    }

    // A Material Symbols glyph is a ligature, so axe measures it as text, at
    // 4.5:1. It is an icon, every one beside the words it stands for, so it
    // is held to the 3:1 of a graphic instead (WCAG 1.4.11). Nothing else is
    // let off.
    // The same ligatures read to axe as a control's visible label, so it
    // finds an icon button named "Clear search" whose label is "close". WCAG
    // 2.5.3 asks that the words a reader sees be in the name, so that is
    // checked here instead: once the hidden icons and avatars' initials are
    // taken out, every word left must be a word of the aria-label.
    const labelInName = (html: string) => {
      const label = /aria-label="([^"]*)"/.exec(html)?.[1]
      if (label === undefined) return false
      const name = new Set(words(label))
      const seen = html
        .replace(/<span\b[^>]*>[^<]*<\/span>/g, (span) =>
          GRAPHIC.test(classOf(span)) && /aria-hidden="true"/.test(span)
            ? ' '
            : span,
        )
        .replace(/<[^>]*>/g, ' ')
      return words(seen).every((word) => name.has(word))
    }
    const failures = results.violations
      .map((violation) => ({
        ...violation,
        nodes: violation.nodes.filter((node) =>
          violation.id === 'color-contrast'
            ? !isIcon(node.html) ||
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
    }
  })
}

// A reader who chose a product colour before the switch offered the sample
// kept that choice under the product's own name. It still asks for a product
// colour, so the page opens in the sample.
test('a product colour stored under its old name opens in the sample', async ({
  page,
}, info) => {
  test.skip(info.project.name !== 'wide-light', 'one project is enough')
  await page.route('https://kansolabs.org/**', (route) => route.abort())
  await page.addInitScript(() =>
    localStorage.setItem(
      'kanso-appearance',
      JSON.stringify({ product: 'daily', scheme: 'system' }),
    ),
  )
  await page.goto('/')
  await expect(page.locator('html')).toHaveAttribute('data-product', 'violet')
})
