import { readFile } from 'node:fs/promises'
import { join } from 'node:path'

import { Button, Card, Link, Stack, Text } from '@kanso-labs/kanso-ui'

import { Icon } from '../components/marks'
import { Prose, withJapanese } from '../components/page'
import { loadMarkdown } from '../content.server'
import { catalogue } from '../catalogue'
import { href, sections } from '../site'
import { sample } from '../tokens.server'
import type { Route } from './+types/home'

// The cover's 480 by 288 box, grown to its band's right edge, at 496, and its
// slab's top, at -28, each with a 16px margin past it.
const ART = { height: 332, top: 44, width: 512 }

/**
 * The markup without its comments. It strips again until nothing changes, so a
 * comment that a removal pieces together from the ones around it goes too.
 */
function withoutComments(markup: string) {
  let previous: string
  do {
    previous = markup
    markup = markup.replace(/<!--[\s\S]*?-->/g, '')
  } while (markup !== previous)
  return markup
}

// The home page: what Kanso is, in the brand book's own opening words, the
// cover's art, a way into each section, the principles, and what is new.

export async function loader() {
  const { body } = await loadMarkdown('overview.md')
  const [intro] = body.split(/\n\s*\n/)
  const principles =
    /## Principles\n+[\s\S]*?\n\n(1\.[\s\S]*?)\n## /.exec(body)?.[1] ?? ''

  // The cover's art: Kanso's blocks and its status marks, drawn in the
  // tokens, with the sample product colour, violet, as the one product colour.
  // It is the library's own sample, so the cover never holds a product's.
  const cover = await readFile(
    join(process.cwd(), 'content', 'components', 'Cover', 'preview.html'),
    'utf8',
  )
  // The cover bleeds its band off the right and its slab off the top, which
  // its frame's edges hide. Here the art ends inside the column, so the box is
  // widened to take both in whole, with the cover's one-step margin all round.
  const art = withoutComments(
    /<svg[\s\S]*?<\/svg>/.exec(cover)?.[0] ?? '',
  ).replace(
    /<svg [^>]*>/,
    `<svg viewBox="0 ${-ART.top} ${ART.width} ${ART.height}" width="${ART.width}" height="${ART.height}">`,
  )
  const product = {
    dark: sample.productTheme.palette.dark.accent,
    label: sample.label,
    light: sample.productTheme.palette.light.accent,
  }

  // What is new: the changelog's latest entry, its heading and its points.
  const changelog = (await loadMarkdown('guide/changelog.md')).body
  const latest = /## (.+)\n+([\s\S]*?)(?=\n## |$)/.exec(changelog)
  const news = latest
    ? {
        heading: latest[1]!.trim(),
        points: latest[2]!
          .split('\n')
          .filter((line) => line.startsWith('- '))
          .map((line) => line.slice(2)),
        summary:
          latest[2]!
            .split('\n')
            .find((line) => line.trim() && !line.startsWith('- ')) ?? '',
      }
    : null

  return { art, intro: intro!, news, principles: principles.trim(), product }
}

export default function Home({ loaderData }: Route.ComponentProps) {
  const { art, intro, news, principles, product } = loaderData
  const built = catalogue.filter((component) => component.kansoUi).length

  return (
    <main className="home" data-pagefind-body id="main" tabIndex={-1}>
      <section aria-labelledby="home-title" className="hero">
        <div className="hero__words">
          <Text
            block
            className="hero__eyebrow"
            tone="muted"
            variant="labelLarge"
          >
            Design system by Kanso Labs
          </Text>
          <h1 className="hero__title" id="home-title">
            Kanso
          </h1>
          <p className="hero__claim">Calm in colour, expressive in form.</p>
          <Text block className="hero__lede" tone="muted" variant="bodyLarge">
            {withJapanese(intro)}
          </Text>
          <Stack direction="row" gap="md" wrap>
            <Button
              href="/get-started"
              icon={<Icon name="arrow_forward" />}
              size="lg"
              variant="filled"
            >
              Get started
            </Button>
            <Button href="/components" size="lg" variant="outlined">
              Browse the components
            </Button>
          </Stack>
        </div>
        {/* The cover's art, a picture of the system's own parts, and what
            its one colour is. */}
        <figure className="hero__figure">
          <div
            aria-hidden="true"
            className="hero__art"
            dangerouslySetInnerHTML={{ __html: art }}
            style={{
              ['--hero-product' as string]: `light-dark(${product.light}, ${product.dark})`,
              aspectRatio: `${ART.width} / ${ART.height}`,
            }}
          />
          <figcaption className="hero__caption">
            In {product.label.toLowerCase()}, a sample product colour
          </figcaption>
        </figure>
      </section>

      <section aria-labelledby="home-sections" className="home__band">
        <div className="home__band-head">
          <Text id="home-sections" render={<h2 />} variant="headlineMedium">
            The system
          </Text>
          <Text block tone="muted" variant="bodyLarge">
            {catalogue.length} components, {built} of them in kanso-ui today,
            moving to Kanso family by family, on the foundations and tokens both
            libraries share.
          </Text>
        </div>
        <ul className="entry-grid">
          {sections.map((section) => (
            <li key={section.path}>
              <Card className="entry" variant="filled">
                <span aria-hidden="true" className="entry__icon">
                  <Icon name={section.icon} />
                </span>
                <Text render={<h3 />} variant="titleLarge">
                  <Link
                    className="entry__link"
                    href={href(section.path)}
                    tone="inherit"
                    underline="hover"
                  >
                    {section.title}
                  </Link>
                </Text>
                <Text block tone="muted" variant="bodyMedium">
                  {section.description}
                </Text>
              </Card>
            </li>
          ))}
        </ul>
      </section>

      <section
        aria-labelledby="home-principles"
        className="home__band home__band--split"
      >
        <div className="home__band-head">
          <Text id="home-principles" render={<h2 />} variant="headlineMedium">
            Five principles
          </Text>
          <Text block tone="muted" variant="bodyLarge">
            When two of them pull apart, the earlier one wins.
          </Text>
          <Text block variant="bodyLarge">
            <Link href="/principles" tone="primary" underline="always">
              The principles, with their reasons
            </Link>
          </Text>
        </div>
        <div className="principles">
          <Prose>{principles}</Prose>
        </div>
      </section>

      {news ? (
        <section
          aria-labelledby="home-news"
          className="home__band home__band--split"
        >
          <div className="home__band-head">
            <Text id="home-news" render={<h2 />} variant="headlineMedium">
              What&rsquo;s new
            </Text>
            <Text block tone="muted" variant="bodyLarge">
              {news.heading}
            </Text>
            <Text block variant="bodyLarge">
              <Link
                href="/resources/changelog"
                tone="primary"
                underline="always"
              >
                The changelog
              </Link>
            </Text>
          </div>
          <Card className="news" variant="outlined">
            <Stack gap="md">
              <Text block variant="bodyLarge">
                {news.summary}
              </Text>
              <Prose>
                {news.points.map((point) => `- ${point}`).join('\n')}
              </Prose>
            </Stack>
          </Card>
        </section>
      ) : null}
    </main>
  )
}
