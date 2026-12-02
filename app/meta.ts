import { NAME, ORIGIN } from './site'

// The metadata every page carries. A route's own meta replaces its parent's
// entirely, the canonical address and the social card included, so each route
// builds its whole list here.
export function pageMeta({
  description,
  path,
  site = NAME,
  title,
}: {
  description: string
  /** The page's path, without the leading slash; '' for the home page. */
  path: string
  /**
   * The name the title ends with and the social card's site name: Kanso,
   * except on the Brand pages, which are the company's brand and say Kanso
   * Labs, as kanso-labs/brand's guidelines set out under Names.
   */
  site?: string
  title?: string
}) {
  const full = title
    ? `${title} · ${site}`
    : `${NAME} · Design system by Kanso Labs`
  const url = `${ORIGIN}/${path}`

  return [
    { title: full },
    { content: description, name: 'description' },
    { href: url, rel: 'canonical', tagName: 'link' },
    { content: site, property: 'og:site_name' },
    { content: full, property: 'og:title' },
    { content: description, property: 'og:description' },
    { content: url, property: 'og:url' },
    { content: path ? 'article' : 'website', property: 'og:type' },
    // The social card: a copy of the Brand section's
    // /brand/social/og-card-1200x630.png, held to it by app/brand.test.ts.
    { content: `${ORIGIN}/og-card-1200x630.png`, property: 'og:image' },
    { content: '1200', property: 'og:image:width' },
    { content: '630', property: 'og:image:height' },
    { content: 'Kanso Labs', property: 'og:image:alt' },
    { content: 'summary_large_image', name: 'twitter:card' },
  ]
}
