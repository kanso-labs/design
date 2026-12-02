// Checks the palette's contrast pairs, then writes into public/brand/:
//
// - kanso-labs-brand.zip, every file in the asset folders at its path there,
//   with LICENSE.md, which the Downloads page offers;
// - the logo's old names. The files were kanso-* until 2026-12, when the logo
//   took LABS and every form became kanso-labs-*. Each old name is served as a
//   copy of the file that replaced it, so an old address lands on today's
//   logo. The archive holds only the new names;
// - the icons and the social card the site itself uses, copied to the paths
//   browsers and crawlers look for: public/'s favicons, app icons and
//   og-card-1200x630.png, and public/brand/'s three root icons.
//
// Run it with `npm run brand:build`, after compose and render.

import {
  cpSync,
  readdirSync,
  readFileSync,
  statSync,
  writeFileSync,
} from 'node:fs'
import { join } from 'node:path'
import { zipSync } from 'fflate'
import { checkContrast, contrastOf } from './contrast.ts'
import { root, site } from './paths.mjs'

const zip = 'kanso-labs-brand.zip'
// What the archive carries, at their paths in public/brand/.
const published = [
  'colors',
  'guidelines',
  'icons',
  'logo',
  'social',
  'typography',
]
// Every entry's date: the day the logo took Labs. A fixed date makes the
// archive the same bytes on every build, so CI can check it is up to date. It
// is a local date, which is what a zip records, so it reads the same in every
// time zone.
const mtime = new Date(2026, 11, 2)

// Sorted, so the archive's order does not depend on the file system.
function files(dir) {
  return readdirSync(dir)
    .sort()
    .flatMap((name) => {
      const path = join(dir, name)
      return statSync(path).isDirectory() ? files(path) : [path]
    })
}

const isAlias = (path) => /\/kanso-(?!labs-)[^/]*$/.test(path)

const pairs = contrastOf(
  JSON.parse(readFileSync(join(root, 'colors/palette.json'), 'utf8')),
)
checkContrast(pairs)
console.log(`${pairs.length} contrast pairs meet WCAG AA`)

// [old, new], at their paths in public/brand/.
const aliases = files(join(root, 'logo'))
  .map((file) => file.slice(root.length))
  .filter((path) => path.split('/').pop().startsWith('kanso-labs-'))
  .map((path) => [path.replace('/kanso-labs-', '/kanso-'), path])
for (const [old, path] of aliases) cpSync(join(root, path), join(root, old))
console.log(`logo/ (${aliases.length} old names)`)

// [where the site serves it, the brand's file]. app/brand.test.ts holds each
// to the brand's.
const copies = [
  ...[
    'apple-touch-icon.png',
    'favicon.ico',
    'favicon.svg',
    'icon-192.png',
    'icon-512.png',
    'icon-maskable-192.png',
    'icon-maskable-512.png',
  ].map((name) => [join(site, name), `icons/${name}`]),
  [join(site, 'og-card-1200x630.png'), 'social/og-card-1200x630.png'],
  ...['apple-touch-icon.png', 'favicon.ico', 'favicon.svg'].map((name) => [
    join(root, name),
    `icons/${name}`,
  ]),
]
for (const [to, path] of copies) cpSync(join(root, path), to)
console.log(`${copies.length} icons and cards the site serves`)

const archive = {}
for (const dir of published) {
  for (const file of files(join(root, dir))) {
    const path = file.slice(root.length)
    if (isAlias(path)) continue
    archive[`kanso-labs-brand/${path}`] = [readFileSync(file), { mtime }]
  }
}
archive['kanso-labs-brand/LICENSE.md'] = [
  readFileSync(join(root, 'LICENSE.md')),
  { mtime },
]
writeFileSync(join(root, zip), zipSync(archive, { level: 9 }))
console.log(`${zip} (${Object.keys(archive).length} files)`)
