import GithubSlugger from 'github-slugger'

// What a page needs from one of the design system's Markdown files: its title,
// the sentence that describes it, the body without the title, and the
// headings the page's contents list. Pure, so the tests can hand it any text.

export type Heading = { id: string; level: 2 | 3; text: string }

export type Document = {
  body: string
  description: string
  headings: Heading[]
  title: string
}

/** Markdown's inline syntax taken out, for a description or a heading. */
export function plain(text: string) {
  return text
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/[`*_]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
}

export function read(markdown: string, fallbackTitle = ''): Document {
  const lines = markdown.replace(/\r\n/g, '\n').split('\n')
  let title = fallbackTitle
  if (lines[0]?.startsWith('# ')) {
    title = plain(lines.shift()!.slice(2))
  }
  const body = lines.join('\n').trim()

  // The first paragraph, which every page here opens with, is the page's
  // description.
  const first = body.split(/\n\s*\n/).find((block) => /^[^#|\-\d>]/.test(block))
  const description = plain(first ?? '')

  // The same slugs rehype-slug gives the headings when the body is drawn, so
  // the contents link to them.
  const slugger = new GithubSlugger()
  const headings: Heading[] = []
  let fenced = false
  for (const line of body.split('\n')) {
    if (line.startsWith('```')) fenced = !fenced
    const match = !fenced && /^(#{2,3}) (.+)$/.exec(line)
    if (match) {
      const text = plain(match[2]!)
      headings.push({
        id: slugger.slug(text),
        level: match[1]!.length as 2 | 3,
        text,
      })
    }
  }

  return { body, description, headings, title }
}
