import { Card, Link, Stack, Text } from '@kanso-labs/kanso-ui'

import { catalogue, groups } from '../catalogue'
import { Icon } from '../components/marks'
import { PageHeader, SectionHeading, Shell } from '../components/page'
import { aliases, Preview } from '../components/preview'
import { loadPreview } from '../content.server'
import { thumbnails } from '../examples'
import { pageMeta } from '../meta'
import { sectionOf } from '../site'
import { stylesheet } from '../tokens.server'
import type { Route } from './+types/components'

// The design's previews, for the cards of the components the site has no live
// example of: the others show their example.
export async function loader() {
  const designed = catalogue.filter((component) => !thumbnails[component.slug])
  return {
    previews: Object.fromEntries(
      await Promise.all(
        designed.map(
          async (component) =>
            [component.slug, await loadPreview(component.name)] as const,
        ),
      ),
    ),
    variables: aliases(Object.keys(stylesheet.root.light)),
  }
}

/**
 * A card's picture of its component: the live example, shrunk, or the
 * design's preview. It is a picture only: inert, so neither the keyboard nor
 * a screen reader stops in it, and the card's link names the component.
 */
function Thumbnail({
  preview,
  slug,
  title,
  variables,
}: {
  preview?: string
  slug: string
  title: string
  variables: string
}) {
  const Example = thumbnails[slug]
  return (
    <div aria-hidden="true" className="thumb" inert>
      <div className="thumb__stage">
        {preview ? (
          <Preview
            body={preview}
            height={240}
            title={`${title}, the design`}
            variables={variables}
          />
        ) : Example ? (
          <Example />
        ) : null}
      </div>
    </div>
  )
}

const slug = (group: string) => group.toLowerCase()

export const meta: Route.MetaFunction = () =>
  pageMeta({
    description: sectionOf('components')!.description,
    path: 'components',
    title: 'Components',
  })

/**
 * Whether kanso-ui has the component, in words and an icon, never colour
 * alone. Every component in the catalogue has a kanso-ui name today; the
 * "Designed" form is for one the design system draws before kanso-ui builds it.
 */
export function Availability({ kansoUi }: { kansoUi: string | null }) {
  return (
    <span
      className={
        kansoUi ? 'availability' : 'availability availability--designed'
      }
    >
      <Icon name={kansoUi ? 'check_circle' : 'design_services'} />
      {kansoUi ? `In kanso-ui as ${kansoUi}` : 'Designed, coming to kanso-ui'}
    </span>
  )
}

export default function Components({ loaderData }: Route.ComponentProps) {
  const { previews, variables } = loaderData
  const section = sectionOf('components')!
  const unexampled = catalogue.filter(
    (component) => !thumbnails[component.slug],
  ).length
  const headings = groups.map((group) => ({
    id: slug(group),
    level: 2 as const,
    text: group,
  }))

  return (
    <Shell current="components" headings={headings} section={section}>
      <article className="article">
        <PageHeader
          lede={`${catalogue.length} components in seven groups. Each page has the design's guidelines and live examples in kanso-ui${unexampled ? `; the ${unexampled} with no live example yet show the design's own preview` : ''}.`}
          title="Components"
        />
        {groups.map((group) => (
          <section aria-labelledby={slug(group)} className="group" key={group}>
            <SectionHeading id={slug(group)}>{group}</SectionHeading>
            <ul className="card-grid">
              {catalogue
                .filter((component) => component.group === group)
                .map((component) => (
                  <li key={component.slug}>
                    <Card
                      className="card-link card-link--component"
                      padding="none"
                      variant="outlined"
                    >
                      <Thumbnail
                        preview={previews[component.slug]}
                        slug={component.slug}
                        title={component.title}
                        variables={variables}
                      />
                      <Stack className="card-link__body" gap="sm">
                        <Text render={<h3 />} variant="titleLarge">
                          <Link
                            href={`/components/${component.slug}`}
                            tone="inherit"
                            underline="hover"
                          >
                            {component.title}
                          </Link>
                        </Text>
                        <Text block tone="muted" variant="bodyMedium">
                          {component.subtitle}
                        </Text>
                        <Text block variant="labelMedium">
                          <Availability kansoUi={component.kansoUi} />
                        </Text>
                      </Stack>
                    </Card>
                  </li>
                ))}
            </ul>
          </section>
        ))}
      </article>
    </Shell>
  )
}
