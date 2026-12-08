import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { test } from 'node:test'

import { productRoles } from '@kanso-labs/kanso-ui-core'
import { demoProductThemes } from '@kanso-labs/kanso-ui-core/themes'

import {
  contrast,
  groundOf,
  parse,
  product,
  productColours,
  ratio,
  resolve,
  rgb,
} from './tokens.ts'

const sample = `
:root { --kui-color-paper: #fafafa; --kui-color-ink: var(--kui-color-black); --kui-color-black: #111111; }
@media (prefers-color-scheme: dark) {
  :root { --kui-color-paper: #111111; --kui-color-ink: #fafafa; }
}
`

test('parse reads the base in both schemes', () => {
  const sheet = parse(sample)
  assert.equal(sheet.root.light['kui-color-paper'], '#fafafa')
  assert.equal(sheet.root.dark['kui-color-paper'], '#111111')
})

test('productColours reads a ProductTheme’s changes as declarations', () => {
  assert.deepEqual(
    productColours({
      dark: { '--kui-color-accent': '#cdb0f5' },
      light: { '--kui-color-accent': '#6b3fa0' },
    }),
    {
      dark: { 'kui-color-accent': '#cdb0f5' },
      light: { 'kui-color-accent': '#6b3fa0' },
    },
  )
})

test('product lists each role under its token name, with its note', () => {
  const rows = product(
    {
      dark: { accentOnInk: '#6b3fa0' },
      light: { accentOnInk: '#c9a8f0' },
    },
    ['accentOnInk'],
    { tokens: { 'kui-color-accent-on-ink': 'On an ink ground.' } },
  )
  assert.deepEqual(rows, [
    {
      name: 'accent-on-ink',
      note: 'On an ink ground.',
      value: { dark: '#6b3fa0', light: '#c9a8f0' },
    },
  ])
})

test('resolve follows var() to a value', () => {
  const sheet = parse(sample)
  assert.equal(resolve('var(--kui-color-ink)', sheet.root.light), '#111111')
})

test('contrast is WCAG 2’s ratio', () => {
  assert.deepEqual(rgb('#ffffff'), [255, 255, 255])
  assert.equal(ratio(contrast('#000000', '#ffffff')!), '21.0:1')
  // Rounded down, so a pair is never shown passing a threshold it misses.
  assert.equal(ratio(4.499), '4.4:1')
})

test('groundOf pairs a colour with what it is read on', () => {
  const names = new Set([
    'paper',
    'ink',
    'accent',
    'on-accent',
    'container',
    'on-container-muted',
  ])
  assert.deepEqual(groundOf('on-accent', names), {
    ground: 'accent',
    text: 'on-accent',
  })
  assert.deepEqual(groundOf('accent', names), {
    ground: 'accent',
    text: 'on-accent',
  })
  assert.deepEqual(groundOf('on-container-muted', names).ground, 'container')
  assert.deepEqual(groundOf('paper', names), { ground: 'paper', text: 'ink' })
})

test('the installed kanso-ui ships Kanso’s tokens in both schemes', () => {
  const require = createRequire(import.meta.url)
  const path = require.resolve('@kanso-labs/kanso-ui/tokens.css')
  const sheet = parse(readFileSync(path, 'utf8'))
  for (const scheme of ['light', 'dark'] as const) {
    const all = sheet.root[scheme]
    const ink = resolve(all['kui-color-ink']!, all)
    const paper = resolve(all['kui-color-paper']!, all)
    assert.ok(contrast(ink, paper)! >= 4.5, `ink on paper, ${scheme}`)
  }
})

test('the sample product colour comes from the kanso-ui-core kanso-ui is built with', () => {
  const require = createRequire(import.meta.url)
  const site = require('../package.json') as {
    dependencies: Record<string, string>
  }
  const kansoUi = require('@kanso-labs/kanso-ui/package.json') as {
    devDependencies: Record<string, string>
  }
  // The token notes are read at kanso-ui's kanso-ui-core, and the sample from
  // the site's own: a bump of one without the other would set them apart.
  assert.equal(
    site.dependencies['@kanso-labs/kanso-ui-core'],
    kansoUi.devDependencies['@kanso-labs/kanso-ui-core'],
  )
  const theme = demoProductThemes.violet.productTheme
  const colours = product(theme.palette, productRoles, { tokens: {} }, theme)
  assert.equal(colours.length, productRoles.length)
  // Every role shows a value, those the sample's palette leaves out included.
  for (const { name, value } of colours) {
    assert.ok(value.light && value.dark, name)
  }
  assert.equal(
    productColours(theme.changes).light['kui-color-accent'],
    theme.palette.light.accent,
  )
})
