import { Card, Link, Stack, Text } from '@kanso-labs/kanso-ui'

import { PageHeader, Shell } from '../components/page'
import { loadMarkdown } from '../content.server'
import { pageMeta } from '../meta'
import { href, sectionOf } from '../site'
import type { Route } from './+types/section'

// A section's own page: what it is about, and a card for each of its pages
// with the sentence that opens it.
export async function loader({ request }: Route.LoaderArgs) {
  const path = new URL(request.url).pathname
    .replace(/\.data$/, '')
    .replace(/^\/+|\/+$/g, '')
  const section = sectionOf(path)

  if (!section || section.path !== path) {
    throw new Response('Not found', { status: 404 })
  }

  const descriptions = await Promise.all(
    section.pages.map(async (page) =>
      page.file ? (await loadMarkdown(page.file)).description : null,
    ),
  )

  return { descriptions, path }
}

export const meta: Route.MetaFunction = ({ loaderData }) => {
  const section = loaderData ? sectionOf(loaderData.path) : undefined
  return section
    ? pageMeta({
        description: section.description,
        path: section.path,
        title: section.title,
      })
    : []
}

const blurbs: Record<string, string> = {
  'resources/kanso-ui':
    'The React library, on React Aria: installing it, its tokens and themes.',
  'resources/kanso-ui-core':
    "The design data Kanso UI's two component libraries share: data and types only.",
  'resources/react-native-kanso-ui':
    'The React Native library, with the same names and props as kanso-ui.',
  'tokens/colour':
    'Every colour role in light and dark, with its usage note and contrast.',
  'tokens/shape-and-elevation':
    'Corners, shadows and the opacities of the state layers.',
  'tokens/space-and-size':
    'The 4px spacing grid, control and row heights, icons and avatars.',
  'tokens/typography':
    "The three families and Kanso's type styles, with each Material Design role.",
}

export default function SectionPage({ loaderData }: Route.ComponentProps) {
  const { descriptions, path } = loaderData
  const section = sectionOf(path)!

  return (
    <Shell current={path} section={section}>
      <article className="article">
        <PageHeader lede={section.description} title={section.title} />
        <ul className="card-grid">
          {section.pages.map((page, index) => (
            <li key={page.path}>
              <Card className="card-link" variant="outlined">
                <Stack gap="sm">
                  <Text render={<h2 />} variant="titleLarge">
                    <Link
                      href={href(page.path)}
                      tone="inherit"
                      underline="hover"
                    >
                      {page.title}
                    </Link>
                  </Text>
                  <Text block tone="muted" variant="bodyMedium">
                    {descriptions[index] ?? blurbs[page.path] ?? ''}
                  </Text>
                </Stack>
              </Card>
            </li>
          ))}
        </ul>
      </article>
    </Shell>
  )
}
