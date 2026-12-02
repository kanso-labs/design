// Where the brand's scripts read and write. The drawings are in brand/source/;
// everything built from them is written into public/brand/, where the site
// serves it at /brand/<path>, so running the scripts updates the served files
// in place. Only the scripts import this: the site resolves its own paths.

import { fileURLToPath } from 'node:url'

/** brand/source/: the drawings, leaf.svg, kanso.svg and labs.svg. */
export const source = fileURLToPath(new URL('../source/', import.meta.url))

/** public/: the site's own icons and social card are copies of the brand's. */
export const site = fileURLToPath(new URL('../../public/', import.meta.url))

/** public/brand/: every file built from them, and the rest of the brand. */
export const root = fileURLToPath(
  new URL('../../public/brand/', import.meta.url),
)
