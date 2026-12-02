import assert from 'node:assert/strict'
import { test } from 'node:test'

import { schemes } from './schemes.ts'

const sample = `
:root { --kui-color-paper: #fafafa; --kui-shadow-kanso-1: 0 1px 2px rgba(0, 0, 0, 0.1); --kui-spacing-kanso-lg: 16px; }
.kui-theme-daily { --kui-color-accent: #1f4e8c; }
@media (prefers-color-scheme: dark) {
  :root { --kui-color-paper: #111111; --kui-shadow-kanso-1: none; }
  .kui-theme-daily { --kui-color-accent: #8fb4e8; }
}
`

test('a colour that differs by scheme becomes light-dark()', () => {
  assert.match(
    schemes(sample),
    /--kui-color-paper: light-dark\(#fafafa, #111111\);/,
  )
})

test('a value that is the same in both schemes is written once', () => {
  const css = schemes(sample)
  assert.equal(css.match(/--kui-spacing-kanso-lg/g)?.length, 1)
})

test('anything else that differs takes its dark value under the pin and the system', () => {
  const css = schemes(sample)
  assert.match(
    css,
    /:root\[data-scheme='dark'\] \{\n {2}--kui-shadow-kanso-1: none;/,
  )
  assert.match(
    css,
    /@media \(prefers-color-scheme: dark\) \{\n:root:not\(\[data-scheme='light'\]\) \{\n {2}--kui-shadow-kanso-1: none;/,
  )
})

test('Daily applies on <html> and inside .kui-theme-daily', () => {
  assert.match(
    schemes(sample),
    /:root\[data-product='daily'\],\n\.kui-theme-daily \{\n {2}--kui-color-accent: light-dark\(#1f4e8c, #8fb4e8\);/,
  )
})
