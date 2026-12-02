// Cuts Material Symbols Rounded down to the icons the site draws, in
// build/client, after `scripts/site.ts`.
//
// Fontsource's face holds every icon, about 1.4MB with the weight and fill
// axes. An icon is a ligature: the letters of its name, which the font's
// `liga` feature turns into one glyph. Subsetting by characters keeps every
// ligature those letters can spell, so this subsets by glyph instead: it
// shapes each name the site uses to find its glyph, and keeps those glyphs and
// the letters, without the layout closure that would bring the rest back. The
// weight and fill axes stay, so a selected icon still draws filled.
//
// The names come from two places, so that none is missed:
//
// - every built page, the preview frames' markup inside it included, for
//   whatever was drawn when the page was prerendered;
// - the site's source, for an icon only drawn in the browser, such as one in
//   a menu that opens on a press.
//
// An icon left out would draw as its name in letters; tests/pages.spec.ts
// fails a page where one does.
import { readdir, readFile, writeFile } from 'node:fs/promises'
import { join } from 'node:path'

import * as hb from 'harfbuzzjs'
import wawoff2 from 'wawoff2'

const ROOT = join(import.meta.dirname, '..')
const CLIENT = join(ROOT, 'build', 'client')
const FACE = 'material-symbols-rounded-latin-fill-normal'

// From HarfBuzz's hb-subset.h: keep only the glyphs asked for, not every
// glyph a GSUB rule could reach from them.
const NO_LAYOUT_CLOSURE = 0x200

// The characters an icon's name is spelt in, which its ligature matches.
const LETTERS = 'abcdefghijklmnopqrstuvwxyz0123456789_'

async function files(directory: string, test: (name: string) => boolean) {
  const found: string[] = []
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const path = join(directory, entry.name)
    if (entry.isDirectory()) {
      if (entry.name !== 'node_modules' && !entry.name.startsWith('.')) {
        found.push(...(await files(path, test)))
      }
    } else if (test(entry.name)) {
      found.push(path)
    }
  }
  return found
}

const decode = (html: string) =>
  html
    .replaceAll('&lt;', '<')
    .replaceAll('&gt;', '>')
    .replaceAll('&quot;', '"')
    .replaceAll('&#x27;', "'")
    .replaceAll('&#39;', "'")
    .replaceAll('&amp;', '&')

/** The text of every element whose classes include `icon` or `k-icon`. */
export function namesInHtml(html: string) {
  const names = new Set<string>()
  const element = /<span\b[^>]*\bclass="([^"]*)"[^>]*>\s*([a-z0-9_]+)\s*</g
  for (const match of decode(html).matchAll(element)) {
    if (match[1]!.split(/\s+/).some((name) => /^(k-)?icon$/.test(name))) {
      names.add(match[2]!)
    }
  }
  return names
}

/** The names the source gives `<Icon>`, and the `icon` fields of its data. */
export function namesInSource(source: string) {
  const names = new Set<string>()
  const literal = /'([a-z0-9_]+)'|"([a-z0-9_]+)"/g
  for (const match of source.matchAll(/<Icon\s+name=(\{[^}]*\}|"[^"]*")/g)) {
    for (const name of match[1]!.matchAll(literal)) {
      names.add(name[1] ?? name[2]!)
    }
  }
  for (const match of source.matchAll(/\bicon:\s*'([a-z0-9_]+)'/g)) {
    names.add(match[1]!)
  }
  return names
}

/** The glyph each name's ligature gives; a name the font lacks is dropped. */
function glyphsOf(ttf: Uint8Array, names: Iterable<string>) {
  const face = new hb.Face(new hb.Blob(ttf.slice().buffer))
  const font = new hb.Font(face)
  const glyphs = new Map<string, number>()
  for (const name of names) {
    const buffer = new hb.Buffer()
    buffer.addText(name)
    buffer.guessSegmentProperties()
    hb.shape(font, buffer)
    const infos = buffer.getGlyphInfos()
    if (infos.length === 1) glyphs.set(name, infos[0]!.codepoint)
  }
  return glyphs
}

async function subset(ttf: Uint8Array, glyphs: Iterable<number>) {
  const wasm = await readFile(
    join(ROOT, 'node_modules/harfbuzzjs/dist/harfbuzz-subset.wasm'),
  )
  const { instance } = await WebAssembly.instantiate(wasm)
  const x = instance.exports as Record<string, (...args: number[]) => number>
  const memory = instance.exports.memory as WebAssembly.Memory
  x._initialize?.()

  const at = x.malloc!(ttf.byteLength)
  new Uint8Array(memory.buffer).set(ttf, at)
  // 2 is HB_MEMORY_MODE_WRITABLE: HarfBuzz may use the bytes where they are.
  const blob = x.hb_blob_create!(at, ttf.byteLength, 2, 0, 0)
  const face = x.hb_face_create!(blob, 0)
  x.hb_blob_destroy!(blob)

  const input = x.hb_subset_input_create_or_fail!()
  const unicodes = x.hb_subset_input_unicode_set!(input)
  for (const letter of LETTERS) x.hb_set_add!(unicodes, letter.codePointAt(0)!)
  const kept = x.hb_subset_input_glyph_set!(input)
  for (const glyph of glyphs) x.hb_set_add!(kept, glyph)
  x.hb_subset_input_set_flags!(input, NO_LAYOUT_CLOSURE)

  const result = x.hb_subset_or_fail!(face, input)
  if (!result) throw new Error('symbols: HarfBuzz could not subset the font')
  const out = x.hb_face_reference_blob!(result)
  const data = x.hb_blob_get_data!(out, 0)
  const bytes = new Uint8Array(memory.buffer).slice(
    data,
    data + x.hb_blob_get_length!(out),
  )
  x.hb_blob_destroy!(out)
  x.hb_face_destroy!(result)
  x.hb_subset_input_destroy!(input)
  x.hb_face_destroy!(face)
  return bytes
}

if (import.meta.main) {
  const drawn = new Set<string>()
  for (const page of await files(CLIENT, (name) => name.endsWith('.html'))) {
    for (const name of namesInHtml(await readFile(page, 'utf8'))) {
      drawn.add(name)
    }
  }
  // The source's literals are candidates: one may be a value compared
  // against, such as 'dark' beside 'dark_mode', and the font has no glyph
  // for it. Only a name a page draws must be in the font.
  const names = new Set(drawn)
  for (const file of await files(join(ROOT, 'app'), (name) =>
    /\.tsx?$/.test(name),
  )) {
    for (const name of namesInSource(await readFile(file, 'utf8'))) {
      names.add(name)
    }
  }

  const assets = join(CLIENT, 'assets')
  const faces = (await readdir(assets)).filter(
    (name) => name.startsWith(FACE) && name.endsWith('.woff2'),
  )
  if (faces.length === 0) throw new Error(`symbols: no ${FACE} in the build`)

  for (const name of faces) {
    const path = join(assets, name)
    const original = await readFile(path)
    const ttf = await wawoff2.decompress(original)
    const glyphs = glyphsOf(ttf, names)
    const missing = [...drawn].filter((icon) => !glyphs.has(icon))
    if (missing.length) {
      console.warn(`symbols: the font has no ${missing.join(', ')}`)
    }
    const woff2 = await wawoff2.compress(await subset(ttf, glyphs.values()))
    await writeFile(path, woff2)
    console.log(
      `symbols: ${glyphs.size} icons, ${Math.round(original.byteLength / 1024)}KB to ${Math.round(woff2.byteLength / 1024)}KB`,
    )
  }
}
