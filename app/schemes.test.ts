import assert from 'node:assert/strict'
import { test } from 'node:test'

import { schemes } from './schemes.ts'

const sample = `
:root { --kui-color-paper: #fafafa; --kui-shadow-kanso-1: 0 1px 2px rgba(0, 0, 0, 0.1); --kui-spacing-kanso-lg: 16px; }
@media (prefers-color-scheme: dark) {
  :root { --kui-color-paper: #111111; --kui-shadow-kanso-1: none; }
}
`

// A product's colours, as productColours reads a ProductTheme's changes.
const product = {
  colours: {
    dark: {
      'kui-color-accent': '#cdb0f5',
      'kui-color-on-spotlight': '#ffffff',
    },
    light: {
      'kui-color-accent': '#6b3fa0',
      'kui-color-on-spotlight': '#ffffff',
    },
  },
  name: 'violet',
}

test('a colour that differs by scheme becomes light-dark()', () => {
  assert.match(
    schemes(sample, product),
    /--kui-color-paper: light-dark\(#fafafa, #111111\);/,
  )
})

test('a value that is the same in both schemes is written once', () => {
  const css = schemes(sample, product)
  assert.equal(css.match(/--kui-spacing-kanso-lg/g)?.length, 1)
})

test('anything else that differs takes its dark value under the pin and the system', () => {
  const css = schemes(sample, product)
  assert.match(
    css,
    /:root\[data-scheme='dark'\] \{\n {2}--kui-shadow-kanso-1: none;/,
  )
  assert.match(
    css,
    /@media \(prefers-color-scheme: dark\) \{\n:root:not\(\[data-scheme='light'\]\) \{\n {2}--kui-shadow-kanso-1: none;/,
  )
})

test('a product applies on <html> under data-product, as productThemeStyle writes it', () => {
  const css = schemes(sample, product)
  assert.match(
    css,
    /:root\[data-product='violet'\] \{\n {2}--kui-color-accent: light-dark\(#6b3fa0, #cdb0f5\);\n {2}--kui-color-on-spotlight: #ffffff;\n\}/,
  )
})
