import assert from 'node:assert/strict'
import { test } from 'node:test'

import { robots, sitemap } from './site.ts'

test('the sitemap lists every page but the not-found one', () => {
  const xml = sitemap(['', 'tokens/colour', '404'])
  assert.match(xml, /<loc>https:\/\/design\.kansolabs\.org\/<\/loc>/)
  assert.match(xml, /tokens\/colour/)
  assert.doesNotMatch(xml, /404/)
})

test('robots.txt points at the sitemap', () => {
  assert.match(
    robots,
    /Sitemap: https:\/\/design\.kansolabs\.org\/sitemap\.xml/,
  )
})
