import assert from 'node:assert/strict'
import { test } from 'node:test'

import {
  asImport,
  baseClass,
  doAndDont,
  kuiOf,
  measurements,
  sections,
} from './component-docs.ts'

const page = `# Button

A button starts an action.

## When to use

When a press does something.

## Do and don't

- Do name the action: "Save".
- Don't write "Click here".
- Don’t put two filled buttons side by side.

## In code

\`k-btn\`, with \`k-btn--sm\`.
`

test('sections splits a page by its ## headings', () => {
  const { intro, sections: found } = sections(page)
  assert.equal(intro, 'A button starts an action.')
  assert.deepEqual(Object.keys(found), [
    'When to use',
    "Do and don't",
    'In code',
  ])
  assert.equal(found['When to use'], 'When a press does something.')
})

test('doAndDont takes only the lines the page writes as Do or Don’t', () => {
  assert.deepEqual(doAndDont(sections(page).sections["Do and don't"]), {
    do: ['Name the action: "Save".'],
    dont: ['Write "Click here".', 'Put two filled buttons side by side.'],
  })
  assert.deepEqual(doAndDont(undefined), { do: [], dont: [] })
})

const declared = {
  'kui-color-accent': '#1f4e8c',
  'kui-radius-kanso-pill': '999px',
  'kui-spacing-kanso-lg': '16px',
}

test('kuiOf maps the design’s names to kanso-ui’s, where kanso-ui has them', () => {
  assert.equal(kuiOf('space-lg', declared), 'kui-spacing-kanso-lg')
  assert.equal(kuiOf('radius-pill', declared), 'kui-radius-kanso-pill')
  assert.equal(kuiOf('accent', declared), 'kui-color-accent')
  assert.equal(kuiOf('space-9xl', declared), undefined)
})

test('measurements reads a class and its modifiers, naming each token', () => {
  const css = `
.k-btn { padding: 0 var(--space-lg); border-radius: var(--radius-pill); color: var(--accent); }
.k-btn--sm { min-height: 32px; }
.k-btnish { padding: 0; }
`
  assert.deepEqual(measurements(css, 'k-btn', declared), [
    {
      selector: 'k-btn',
      values: [
        { property: 'padding', value: '0 16px (space-lg)' },
        { property: 'border-radius', value: '999px (radius-pill)' },
      ],
    },
    {
      selector: 'k-btn--sm',
      values: [{ property: 'min-height', value: '32px' }],
    },
  ])
})

test('baseClass is the first k- class the In code section names', () => {
  assert.equal(baseClass(sections(page).sections['In code']), 'k-btn')
  assert.equal(baseClass(undefined), undefined)
})

test('asImport turns the artifact’s global into an import, its names sorted', () => {
  assert.equal(
    asImport(
      'const { Stack, Button } = window.KansoLabsKansoUi',
      '@kanso-labs/kanso-ui',
    ),
    "import { Button, Stack } from '@kanso-labs/kanso-ui'",
  )
})
