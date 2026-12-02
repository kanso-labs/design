// The Brand section: what its pages show.
//
// The brand's files are in public/brand/, served at /brand/<path>. Those built
// from a drawing are written there by the scripts in brand/scripts/, and the
// manifest the pages list them from, the forms, versions and images, is those
// scripts' own, brand/scripts/assets.ts: one list for both. The palette and its
// contrast pairs are read from public/brand/colors/palette.json by
// brand.server.ts.

export {
  forms,
  images,
  ink,
  logoMasters,
  paper,
  versions,
} from '../brand/scripts/assets.ts'
export type { Form, Image, Version } from '../brand/scripts/assets.ts'
import type { Image } from '../brand/scripts/assets.ts'

/** The brand's sources and scripts, in this repository. */
export const BRAND_SOURCES =
  'https://github.com/kanso-labs/design/tree/main/brand'
/** Where the files are served: public/brand/ in this repository. */
export const FILES = '/brand'
export const ZIP = `${FILES}/kanso-labs-brand.zip`

/** A file's address on this site, from its path in public/brand/. */
export const file = (path: string) => `${FILES}/${path}`

export const description =
  'The Kanso Labs mark, its lockups and icons, the palette and type, and the rules for using them.'

/** The files of one icon or social image, in the order its card lists them. */
export function imageFiles(image: Image) {
  return [
    ...(image.svg.endsWith('favicon.svg') ? [] : [image.svg]),
    ...(image.ico ? [image.ico] : []),
    ...image.outputs.map((output) => output.file),
  ]
}
