import css from '@kanso-labs/kanso-ui/tokens.css?raw'
import kansoUi from '@kanso-labs/kanso-ui/package.json'
import { productRoles } from '@kanso-labs/kanso-ui-core'
import { demoProductThemes } from '@kanso-labs/kanso-ui-core/themes'

import { type Notes, parse, productColours } from './tokens'

// The Tokens pages are built from two files, both read as the site builds:
//
// - kanso-ui's `tokens.css`, from the copy installed here, which holds every
//   token's value in light and dark;
// - kanso-ui-core's `.design-sync/artifact/notes.json`, which holds the usage
//   note the design system gives each token. The package does not publish it,
//   since `design.tokens.json` has no place for a note, so it is read from
//   GitHub at the tag of the kanso-ui-core release this kanso-ui was built
//   from, which is the release whose tokens `tokens.css` holds.
//
// A bump of kanso-ui therefore moves both together, and nothing is copied
// here to fall behind.

export const versions = {
  core: kansoUi.devDependencies['@kanso-labs/kanso-ui-core'],
  kansoUi: kansoUi.version,
}

export const NOTES_URL = `https://raw.githubusercontent.com/kanso-labs/kanso-ui-core/v${versions.core}/.design-sync/artifact/notes.json`

let notes: Promise<Notes> | undefined

export function loadNotes() {
  notes ??= fetch(NOTES_URL).then(async (response) => {
    if (!response.ok) {
      throw new Error(
        `Reading the token notes from ${NOTES_URL} failed: ${response.status}`,
      )
    }
    return (await response.json()) as Notes
  })
  return notes
}

export const stylesheet = parse(css)

// The sample product colour, violet: kanso-ui-core's own, which belongs to no
// product. The site shows a product's colours with it, since tokens.css holds
// the base alone and each product brings its own through defineProductTheme.
export const sample = demoProductThemes.violet
export const sampleColours = productColours(sample.productTheme.changes)
export { productRoles }
