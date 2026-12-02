import { readdir, readFile } from 'node:fs/promises'
import { join } from 'node:path'

import { PageHeader, Prose, SectionHeading, Shell } from '../components/page'
import { loadMarkdown } from '../content.server'
import { ProductColours } from '../examples/product-colours'
import {
  ContrastChecker,
  Corners,
  IconSampler,
  Layers,
  Marks,
  Morphs,
  MotionDemos,
  Spacing,
  TypeScale,
} from '../foundations'
import { pageMeta } from '../meta'
import { pageOf, sectionOf } from '../site'
import { baseOf, colours, family, typeStyles } from '../tokens'
import { loadNotes, sampleColours, stylesheet } from '../tokens.server'
import type { Route } from './+types/guide'

// One of the design system's guide pages, drawn from its Markdown in
// content/guide, with the live part a Foundations page has. Runs when the
// site is built, once for each page's path.

/** Every icon the design's previews draw, by its Material Symbols name. */
async function iconNames() {
  const root = join(process.cwd(), 'content', 'components')
  const names = new Set<string>()
  for (const name of await readdir(root)) {
    const html = await readFile(join(root, name, 'preview.html'), 'utf8').catch(
      () => '',
    )
    for (const match of html.matchAll(
      /class="k-icon[^"]*"[^>]*>\s*([a-z0-9_]+)\s*</g,
    )) {
      names.add(match[1]!)
    }
  }
  return [...names].sort()
}

async function liveData(path: string) {
  const notes = await loadNotes()
  const sheet = stylesheet
  switch (path) {
    case 'foundations/colour':
      return {
        colours: colours(sheet, notes).filter((colour) => !colour.alias),
      }
    case 'foundations/typography':
      return { styles: typeStyles(sheet, notes).filter((style) => style.kanso) }
    case 'foundations/shape-and-marks':
      return {
        radii: family(sheet, notes, 'kui-radius-').filter(
          (token) => token.kanso,
        ),
      }
    case 'foundations/elevation':
      return {
        shadows: family(sheet, notes, 'kui-shadow-').filter(
          (token) => token.kanso,
        ),
      }
    case 'foundations/layout-and-density':
      return {
        spacing: family(sheet, notes, 'kui-spacing-').filter(
          (token) => token.kanso,
        ),
      }
    case 'foundations/icons':
      return { icons: await iconNames() }
    case 'foundations/product-colours':
      return { base: baseOf(sheet, sampleColours) }
    default:
      return {}
  }
}

export async function loader({ request }: Route.LoaderArgs) {
  const path = new URL(request.url).pathname
    .replace(/\.data$/, '')
    .replace(/^\/+|\/+$/g, '')
  const page = pageOf(path)

  if (!page?.file) {
    throw new Response('Not found', { status: 404 })
  }

  return {
    live: await liveData(path),
    path,
    ...(await loadMarkdown(page.file, page.title)),
  }
}

export const meta: Route.MetaFunction = ({ loaderData }) =>
  loaderData
    ? pageMeta({
        description: loaderData.description,
        path: loaderData.path,
        title: pageOf(loaderData.path)?.title ?? loaderData.title,
      })
    : []

type Live = Route.ComponentProps['loaderData']['live']

/** The page's live part, under a heading of its own, and its title. */
function live(
  path: string,
  data: Live,
): { body: React.ReactNode; title: string } | null {
  switch (path) {
    case 'foundations/colour':
      return 'colours' in data && data.colours
        ? {
            body: <ContrastChecker colours={data.colours} />,
            title: 'Try a pair',
          }
        : null
    case 'foundations/typography':
      return 'styles' in data && data.styles
        ? { body: <TypeScale styles={data.styles} />, title: 'The scale, live' }
        : null
    case 'foundations/shape-and-marks':
      return 'radii' in data && data.radii
        ? {
            body: (
              <>
                <Morphs />
                <Marks />
                <Corners radii={data.radii} />
              </>
            ),
            title: 'Morphs, marks and corners, live',
          }
        : null
    case 'foundations/elevation':
      return 'shadows' in data && data.shadows
        ? { body: <Layers shadows={data.shadows} />, title: 'The layers, live' }
        : null
    case 'foundations/layout-and-density':
      return 'spacing' in data && data.spacing
        ? { body: <Spacing steps={data.spacing} />, title: 'The grid, live' }
        : null
    case 'foundations/motion':
      return { body: <MotionDemos />, title: 'Springs and morphs, live' }
    case 'foundations/icons':
      return 'icons' in data && data.icons
        ? {
            body: <IconSampler names={data.icons} />,
            title: 'The icons Kanso uses',
          }
        : null
    case 'foundations/product-colours':
      return 'base' in data && data.base
        ? {
            body: <ProductColours base={data.base} />,
            title: 'The base and a sample, live',
          }
        : null
    default:
      return null
  }
}

export default function Guide({ loaderData }: Route.ComponentProps) {
  const { body, headings, path } = loaderData
  const page = pageOf(path)!
  const section = sectionOf(path)
  // The Overview is the design system's brand book, which has no title of
  // its own and opens with what Kanso is.
  const paragraphs = body.split(/\n\s*\n/)
  const [lede, rest] =
    path === 'overview'
      ? [paragraphs[0], paragraphs.slice(1).join('\n\n')]
      : [undefined, body]
  const demo = live(path, loaderData.live)
  // The demo follows what the page says it is about, before its first
  // section.
  const first = rest!.search(/^## /m)
  const [intro, sections] =
    first > 0 ? [rest!.slice(0, first), rest!.slice(first)] : ['', rest!]

  return (
    <Shell
      current={path}
      headings={
        demo
          ? [{ id: 'live', level: 2, text: demo.title }, ...headings]
          : headings
      }
      section={section}
    >
      <article className="article">
        <PageHeader eyebrow={section?.title} lede={lede} title={page.title} />
        {intro.trim() ? <Prose>{intro}</Prose> : null}
        {demo ? (
          <section aria-labelledby="live" className="group live">
            <SectionHeading id="live">{demo.title}</SectionHeading>
            {demo.body}
          </section>
        ) : null}
        <Prose>{sections}</Prose>
      </article>
    </Shell>
  )
}
