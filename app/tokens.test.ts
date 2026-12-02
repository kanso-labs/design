import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { test } from 'node:test'

import { contrast, groundOf, parse, ratio, resolve, rgb } from './tokens.ts'

const sample = `
:root { --kui-color-paper: #fafafa; --kui-color-ink: var(--kui-color-black); --kui-color-black: #111111; }
.kui-theme-daily { --kui-color-accent: #1f4e8c; }
@media (prefers-color-scheme: dark) {
  :root { --kui-color-paper: #111111; --kui-color-ink: #fafafa; }
  .kui-theme-daily { --kui-color-accent: #8fb4e8; }
}
`

test('parse reads the base in both schemes and the Daily class', () => {
  const sheet = parse(sample)
  assert.equal(sheet.root.light['kui-color-paper'], '#fafafa')
  assert.equal(sheet.root.dark['kui-color-paper'], '#111111')
  assert.equal(sheet.daily.light['kui-color-accent'], '#1f4e8c')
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
  assert.ok(Object.keys(sheet.daily.light).length > 0, 'the Daily class')
})
