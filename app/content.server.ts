import { readFile } from 'node:fs/promises'
import { join } from 'node:path'

import { read } from './markdown'

// The design system's own words, copied into content/ from the Kanso design
// system artifact. Read as the site builds, so a page's Markdown and its
// previews reach the browser only as the prerendered page and its data.
const root = join(process.cwd(), 'content')

export async function loadMarkdown(file: string, fallbackTitle = '') {
  return read(await readFile(join(root, file), 'utf8'), fallbackTitle)
}

/**
 * A component's preview, as its body alone: the markup between `<body>` and
 * `</body>`, which the page draws in a frame with the design's stylesheet.
 */
export async function loadPreview(name: string) {
  const html = await readFile(
    join(root, 'components', name, 'preview.html'),
    'utf8',
  )
  const match = /<body[^>]*>([\s\S]*)<\/body>/i.exec(html)
  if (!match) {
    throw new Error(`content/components/${name}/preview.html has no <body>`)
  }
  return match[1]!.trim()
}
