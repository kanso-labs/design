import { readFileSync } from 'node:fs'
import { join } from 'node:path'

// Every page the sitemap lists, and the not-found page.
const sitemap = readFileSync(
  join(import.meta.dirname, '..', 'build', 'client', 'sitemap.xml'),
  'utf8',
)

export const paths = [
  ...[
    ...sitemap.matchAll(
      /<loc>https:\/\/design\.kansolabs\.org\/([^<]*)<\/loc>/g,
    ),
  ].map((match) => `/${match[1]}`),
  '/404',
]
