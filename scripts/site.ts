// Finishes React Router's build for GitHub Pages, in build/client:
//
// - Each page is prerendered as <path>/index.html, which Pages answers at
//   <path> with a redirect to <path>/. A copy at <path>.html is served at
//   <path> directly, so each page is published under both names, as
//   kansolabs.org's are. One of the copies is 404.html, which Pages serves
//   for every path it has no file for.
// - sitemap.xml lists every page but the not-found one, and robots.txt points
//   at it.
//
// Run by `npm run build` after `react-router build`. Node runs it as it is,
// stripping its types, so it imports nothing but Node's own modules.
import { copyFile, readdir, writeFile } from 'node:fs/promises'
import { join, relative, sep } from 'node:path'

const ORIGIN = 'https://design.kansolabs.org'
const root = join(import.meta.dirname, '..', 'build', 'client')

async function pages(directory: string): Promise<string[]> {
  const found: string[] = []
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const path = join(directory, entry.name)
    if (entry.isDirectory()) {
      if (entry.name !== 'assets') found.push(...(await pages(path)))
    } else if (entry.name === 'index.html') {
      found.push(relative(root, directory).split(sep).join('/'))
    }
  }
  return found
}

export function sitemap(paths: string[]) {
  const urls = paths
    .filter((path) => path !== '404')
    .sort()
    .map((path) => `  <url><loc>${ORIGIN}/${path}</loc></url>`)
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`
}

export const robots = `User-agent: *\nAllow: /\n\nSitemap: ${ORIGIN}/sitemap.xml\n`

if (import.meta.main) {
  const found = await pages(root)
  for (const path of found) {
    if (path) {
      await copyFile(join(root, path, 'index.html'), join(root, `${path}.html`))
    }
  }
  await writeFile(join(root, 'sitemap.xml'), sitemap(found))
  await writeFile(join(root, 'robots.txt'), robots)
  console.log(`site: ${found.length} pages, sitemap.xml and robots.txt`)
}
