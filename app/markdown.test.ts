import assert from 'node:assert/strict'
import { test } from 'node:test'

import { plain, read } from './markdown.ts'

test('read takes the title, the first paragraph and the headings', () => {
  const page = read(
    '# Colour\n\nKanso is **ink** on [paper](/x).\n\n## Roles\n\n```\n## not a heading\n```\n\n### On paper\n',
  )
  assert.equal(page.title, 'Colour')
  assert.equal(page.description, 'Kanso is ink on paper.')
  assert.deepEqual(page.headings, [
    { id: 'roles', level: 2, text: 'Roles' },
    { id: 'on-paper', level: 3, text: 'On paper' },
  ])
  assert.ok(!page.body.startsWith('# Colour'))
})

test('plain drops Markdown marks', () => {
  assert.equal(
    plain('`--kui-color-ink` and *this*'),
    '--kui-color-ink and this',
  )
})
