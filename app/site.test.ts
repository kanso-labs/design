import assert from 'node:assert/strict'
import { existsSync, statSync } from 'node:fs'
import { join } from 'node:path'
import { test } from 'node:test'

import { pages, sections, sectionOf } from './site.ts'

// A section without a page of its own, such as Get started, links to its
// first page, whose path it shares.
test('every path is unique', () => {
  const paths = [
    ...sections.filter((s) => s.index).map((s) => s.path),
    ...pages.map((p) => p.path),
  ]
  assert.equal(new Set(paths).size, paths.length)
})

// public/ is served as it is, kanso-labs/brand's files under public/brand/
// among it. A page is published at <path>.html and <path>/index.html, so
// neither may be a file there, and the page may not be a file itself: a
// folder of the same name, such as brand/logo/ beside the Logo page, is
// fine.
test('no page takes the path of a file in public/', () => {
  const pub = join(import.meta.dirname, '..', 'public')
  for (const path of [
    ...pages.map((p) => p.path),
    ...sections.filter((s) => s.index).map((s) => s.path),
  ]) {
    for (const taken of [path, `${path}.html`, `${path}/index.html`]) {
      const at = join(pub, taken)
      assert.ok(!existsSync(at) || statSync(at).isDirectory(), taken)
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
