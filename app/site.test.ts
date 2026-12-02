import assert from 'node:assert/strict'
import { existsSync } from 'node:fs'
import { join } from 'node:path'
import { test } from 'node:test'

import { pages, RESERVED, sections, sectionOf } from './site.ts'

// A section without a page of its own, such as Get started, links to its
// first page, whose path it shares.
test('every path is unique', () => {
  const paths = [
    ...sections.filter((s) => s.index).map((s) => s.path),
    ...pages.map((p) => p.path),
  ]
  assert.equal(new Set(paths).size, paths.length)
})

// /brand is kept for a brand section to come, so nothing may take it now.
test('no page takes a reserved path', () => {
  for (const page of pages) {
    for (const reserved of RESERVED) {
      assert.ok(
        page.path !== reserved && !page.path.startsWith(`${reserved}/`),
        page.path,
      )
    }
  }
})

test('every page’s Markdown exists', () => {
  for (const page of pages.filter((p) => p.file)) {
    assert.ok(
      existsSync(join(import.meta.dirname, '..', 'content', page.file!)),
      page.file,
    )
  }
})

test('sectionOf finds a page’s section from any spelling of its path', () => {
  assert.equal(sectionOf('/foundations/colour.html')?.path, 'foundations')
  assert.equal(sectionOf('components/')?.path, 'components')
  assert.equal(sectionOf('nowhere'), undefined)
})
