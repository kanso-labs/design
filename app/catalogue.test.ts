import assert from 'node:assert/strict'
import { readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { test } from 'node:test'

import { catalogue } from './catalogue.ts'

const root = join(import.meta.dirname, '..', 'content', 'components')

// The catalogue is written by hand; the design system's previews say each
// component's group and subtitle in their @dsCard header. They must agree.
test('the catalogue lists every component the design system has', () => {
  const folders = readdirSync(root).filter((name) => name !== 'Cover')
  assert.deepEqual(catalogue.map((c) => c.name).sort(), folders.sort())
})

test('each component’s group and subtitle are its preview’s', () => {
  for (const component of catalogue) {
    const head = readFileSync(
      join(root, component.name, 'preview.html'),
      'utf8',
    ).split('\n')[0]!
    assert.match(head, new RegExp(`group="${component.group}"`), component.name)
    assert.ok(head.includes(`subtitle="${component.subtitle}"`), component.name)
  }
})
