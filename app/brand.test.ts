import assert from 'node:assert/strict'
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { test } from 'node:test'

import { checkContrast } from '../brand/scripts/contrast.ts'
import { contrast } from './brand.server.ts'
import { forms, imageFiles, images, logoMasters } from './brand.ts'

const pub = join(import.meta.dirname, '..', 'public')

test('every file the Brand pages offer is in public/brand/', () => {
  const offered = [
    ...logoMasters().flatMap(({ form, png, svg }) => [
      svg,
      ...form.sizes.map((size) => png(size)),
    ]),
    ...images.flatMap(imageFiles),
    'kanso-labs-brand.zip',
    'LICENSE.md',
  ]
  for (const path of offered) {
    assert.ok(existsSync(join(pub, 'brand', path)), path)
  }
  assert.equal(forms.length, 5)
})

test('every contrast pair the brand lists passes its threshold', () => {
  for (const pair of contrast) {
    assert.ok(pair.ratio >= pair.needs, `${pair.fg} on ${pair.bg}`)
  }
})

// The icons at the site's root and its social card are the brand's, so they
// may not drift from the Brand section's copies of them.
test('the root icons are the brand’s own files', () => {
  for (const [root, brand] of [
    ['favicon.ico', 'icons/favicon.ico'],
    ['favicon.svg', 'icons/favicon.svg'],
    ['apple-touch-icon.png', 'icons/apple-touch-icon.png'],
    ['icon-192.png', 'icons/icon-192.png'],
    ['icon-512.png', 'icons/icon-512.png'],
    ['icon-maskable-192.png', 'icons/icon-maskable-192.png'],
    ['icon-maskable-512.png', 'icons/icon-maskable-512.png'],
    ['og-card-1200x630.png', 'social/og-card-1200x630.png'],
    ['brand/favicon.ico', 'icons/favicon.ico'],
    ['brand/favicon.svg', 'icons/favicon.svg'],
    ['brand/apple-touch-icon.png', 'icons/apple-touch-icon.png'],
  ] as const) {
    assert.deepEqual(
      readFileSync(join(pub, root)),
      readFileSync(join(pub, 'brand', brand)),
      root,
    )
  }
})

// The logo's files were named kanso-* until it took Labs in 2026-12. Each old
// address still answers with the kanso-labs-* file that replaced it.
test('every old logo name is a copy of the file that replaced it', () => {
  let count = 0
  for (const folder of ['png', 'svg']) {
    const dir = join(pub, 'brand', 'logo', folder)
    for (const name of readdirSync(dir)) {
      if (!name.startsWith('kanso-labs-')) continue
      const old = name.replace(/^kanso-labs-/, 'kanso-')
      assert.deepEqual(
        readFileSync(join(dir, old)),
        readFileSync(join(dir, name)),
        `${folder}/${old}`,
      )
      count++
    }
  }
  assert.equal(count, 78)
})

// The same check fails `npm run brand:build` and the prerender.
test('the contrast check fails on a pair below its threshold', () => {
  assert.throws(
    () =>
      checkContrast([
        { bg: '#ffffff', fg: '#cccccc', needs: 4.5, ratio: 1.6, use: 'x' },
      ]),
    /under 4.5:1/,
  )
})
