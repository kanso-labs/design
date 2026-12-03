import { Code, Link, Stack, Text } from '@kanso-labs/kanso-ui'

import { PageHeader, SectionHeading, Shell } from '../components/page'
import { pageMeta } from '../meta'
import { GITHUB, sectionOf, STORYBOOK } from '../site'
import { resolve } from '../tokens'
import { stylesheet, versions } from '../tokens.server'
import type { Route } from './+types/library'

// The three libraries Kanso reaches code through. The words are this site's,
// kept to what each repository's README says of itself; the version named is
// the one this site is built with, read from the installed package.

type Library = {
  description: string
  links: { href: string; label: string }[]
  sections: { body: React.ReactNode; id: string; title: string }[]
}

function Paragraph({ children }: { children: React.ReactNode }) {
  return (
    <Text block variant="bodyLarge">
      {children}
    </Text>
  )
}

function Snippet({ children, label }: { children: string; label: string }) {
  return (
    // A wide line scrolls in its own box, which the keyboard can reach.
    <pre aria-label={label} className="snippet" role="region" tabIndex={0}>
      <code>{children}</code>
    </pre>
  )
}

/**
 * `var(--name, value)`, with the value the installed `tokens.css` gives the
 * token: in `light-dark()` where the two schemes differ, which a pinned scheme
 * reaches as it reaches the components.
 */
function fallback(name: string) {
  const { dark, light } = stylesheet.root
  const value = {
    dark: resolve(dark[name] ?? light[name] ?? '', { ...light, ...dark }),
    light: resolve(light[name] ?? '', light),
  }
  if (!value.light) {
    throw new Error(`tokens.css declares no --${name}`)
  }
  return `var(--${name}, ${
    value.light === value.dark
      ? value.light
      : `light-dark(${value.light}, ${value.dark})`
  })`
}

/** The kanso-ui page's example of an app's own CSS reading the tokens. */
function summary() {
  return `.summary {
  background: ${fallback('kui-color-kanso-surface')};
  border-radius: ${fallback('kui-radius-kanso-xl')};
  color: ${fallback('kui-color-ink')};
  padding: ${fallback('kui-spacing-kanso-lg')};
}`
}

function libraries(
  kansoUi: string,
  core: string,
  css = '',
): Record<string, Library> {
  return {
    'kanso-ui': {
      description:
        'The React component library, built on React Aria Components and styled with StyleX. It ships Kanso’s tokens as its base.',
      links: [
        { href: `${GITHUB}/kanso-ui`, label: 'kanso-labs/kanso-ui on GitHub' },
        { href: STORYBOOK, label: 'Every component in Storybook' },
        {
          href: 'https://www.npmjs.com/package/@kanso-labs/kanso-ui',
          label: '@kanso-labs/kanso-ui on npm',
        },
      ],
      sections: [
        {
          body: (
            <>
              <Paragraph>
                Install the package, at the exact version: minor releases below
                1.0 can rename props, and each is listed in its{' '}
                <Code>UPGRADING.md</Code>.
              </Paragraph>
              <Snippet label="Install kanso-ui">
                {`npm install --save-exact @kanso-labs/kanso-ui@${kansoUi}`}
              </Snippet>
              <Paragraph>
                Components render with no further setup. Every token has a
                built-in default in light and dark, Kanso&rsquo;s since 0.53.0,
                and the library follows the reader&rsquo;s system unless the app
                pins a scheme with the <Code>colorScheme</Code> classes.
              </Paragraph>
              <Snippet label="A first component">
                {`import { Button } from '@kanso-labs/kanso-ui'

export function Done() {
  return <Button variant="filled">Mark as done</Button>
}`}
              </Snippet>
            </>
          ),
          id: 'install',
          title: 'Install',
        },
        {
          body: (
            <>
              <Paragraph>
                kanso-ui ships no typefaces. Kanso&rsquo;s three, Roboto Serif,
                Roboto Flex and Roboto Mono, are open source; this site loads
                them from Fontsource, with Material Symbols Rounded for its
                icons.
              </Paragraph>
              <Snippet label="Load the faces">
                {`import '@fontsource-variable/roboto-flex/opsz.css'
import '@fontsource-variable/roboto-serif/opsz.css'
import '@fontsource-variable/roboto-mono/index.css'`}
              </Snippet>
            </>
          ),
          id: 'faces',
          title: 'Faces',
        },
        {
          body: (
            <>
              <Paragraph>
                Every token is a <Code>--kui-*</Code> custom property, listed on
                the Tokens pages, and the components read each one before their
                built-in value, so an app themes them by overriding it on{' '}
                <Code>:root</Code> or inside a <Code>ThemeScope</Code>.
              </Paragraph>
              <Paragraph>
                The components carry their values inside their own styles,
                though, and declare none of those properties. In your own CSS a
                name resolves only where something declares it: your overrides,
                or <Code>tokens.css</Code>. So give each one its value as the
                fallback, in <Code>light-dark()</Code> where the schemes differ,
                which follows a pinned scheme as the components do:
              </Paragraph>
              <Snippet label="Read the tokens">{css}</Snippet>
              <Paragraph>
                <Code>tokens.css</Code> lists those properties, a reference
                rather than a runtime dependency. A page that loads it declares
                every colour on <Code>:root</Code> under{' '}
                <Code>prefers-color-scheme</Code>, and those declarations win
                over a pin, so an app that pins a scheme or a product does not
                load it. A product brings its colour as a theme it builds once
                from its palette with <Code>defineProductTheme</Code>, which
                checks every pair against Kanso&rsquo;s contrast targets, then
                hands to <Code>ThemeScope</Code>&rsquo;s{' '}
                <Code>productTheme</Code>, or puts on <Code>&lt;html&gt;</Code>{' '}
                with <Code>productThemeStyle</Code>.
              </Paragraph>
            </>
          ),
          id: 'tokens',
          title: 'Tokens and themes',
        },
      ],
    },
    'kanso-ui-core': {
      description:
        "The design data Kanso UI's two component libraries share, in the Kanso design language: every token in each scheme, the product roles and the check a product colour passes, the demo schemes with a sample product colour, and the glyphs' path data. It is data and types only; both libraries bundle what they read, so an app installs one of them rather than this.",
      links: [
        {
          href: `${GITHUB}/kanso-ui-core`,
          label: 'kanso-labs/kanso-ui-core on GitHub',
        },
        {
          href: 'https://github.com/kanso-labs/kanso-ui-core/issues/152',
          label: 'The epic that moves the components to Kanso',
        },
      ],
      sections: [
        {
          body: (
            <>
              <Paragraph>
                kanso-ui-core holds the tokens, in{' '}
                <Code>src/tokens/design.tokens.json</Code>: Kanso&rsquo;s own,
                and the Material Design roles the components read today as
                aliases of the Kanso token each takes. It builds the{' '}
                <Code>tokens.css</Code> both libraries publish byte for byte.
              </Paragraph>
              <Paragraph>
                An app never installs it: kanso-ui and react-native-kanso-ui
                take it as a pinned devDependency and bundle what they read.
                kanso-ui {kansoUi}, which this site is built with, carries
                kanso-ui-core {core}.
              </Paragraph>
            </>
          ),
          id: 'tokens',
          title: 'The tokens',
        },
        {
          body: (
            <Paragraph>
              The Kanso UI artifact is the tokens&rsquo; source of truth. A
              token edited there comes back to kanso-ui-core through a pull
              request opened by a daily sync, then reaches both libraries with
              their next release and the Renovate bump that follows it. This
              site follows kanso-ui, so its Tokens pages move with the same
              bump.
            </Paragraph>
          ),
          id: 'sync',
          title: 'How a change travels',
        },
      ],
    },
    'react-native-kanso-ui': {
      description:
        'kanso-ui for React Native, with the same component names and props. It ships Kanso’s tokens as its base since 0.18.0.',
      links: [
        {
          href: `${GITHUB}/react-native-kanso-ui`,
          label: 'kanso-labs/react-native-kanso-ui on GitHub',
        },
        {
          href: 'https://www.npmjs.com/package/@kanso-labs/react-native-kanso-ui',
          label: '@kanso-labs/react-native-kanso-ui on npm',
        },
      ],
      sections: [
        {
          body: (
            <>
              <Snippet label="Install react-native-kanso-ui">
                {'npm install --save-exact @kanso-labs/react-native-kanso-ui'}
              </Snippet>
              <Paragraph>
                Each component keeps kanso-ui&rsquo;s name and props, so a Kanso
                page names one component for both platforms. Phones take
                Kanso&rsquo;s comfortable density: 48px controls and 60px rows.
              </Paragraph>
            </>
          ),
          id: 'install',
          title: 'Install',
        },
        {
          body: (
            <Paragraph>
              Tokens reach components through <Code>ThemeScope</Code>, which
              takes kanso-ui-core&rsquo;s maps of the base, its light and dark.
              A product brings its colour as the same theme the web takes, built
              once with <Code>defineProductTheme</Code> and handed to{' '}
              <Code>ThemeScope</Code>&rsquo;s <Code>productTheme</Code>, since
              react-native-kanso-ui 0.20.0. There is no{' '}
              <Code>productThemeStyle</Code> on phones, which have no{' '}
              <Code>&lt;html&gt;</Code> to put it on.
            </Paragraph>
          ),
          id: 'themes',
          title: 'Themes',
        },
      ],
    },
  }
}

export function loader({ params }: Route.LoaderArgs) {
  if (!(params.library in libraries('', ''))) {
    throw new Response('Not found', { status: 404 })
  }
  return {
    css: params.library === 'kanso-ui' ? summary() : '',
    library: params.library,
    versions,
  }
}

export const meta: Route.MetaFunction = ({ loaderData }) =>
  loaderData
    ? pageMeta({
        description: libraries('', '')[loaderData.library]!.description,
        path: `resources/${loaderData.library}`,
        title: loaderData.library,
      })
    : []

export default function LibraryPage({ loaderData }: Route.ComponentProps) {
  const { css, library, versions } = loaderData
  const entry = libraries(versions.kansoUi, versions.core, css)[library]!
  const path = `resources/${library}`

  return (
    <Shell
      current={path}
      headings={entry.sections.map((section) => ({
        id: section.id,
        level: 2,
        text: section.title,
      }))}
      section={sectionOf(path)}
    >
      <article className="article">
        <PageHeader
          eyebrow="Resources"
          lede={entry.description}
          title={library}
        >
          <Stack direction="row" gap="lg" wrap>
            {entry.links.map((link) => (
              <Text key={link.href} variant="labelLarge">
                <Link href={link.href} tone="primary" underline="always">
                  {link.label}
                </Link>
              </Text>
            ))}
          </Stack>
        </PageHeader>
        {entry.sections.map((section) => (
          <section
            aria-labelledby={section.id}
            className="group prose"
            key={section.id}
          >
            <SectionHeading id={section.id}>{section.title}</SectionHeading>
            {section.body}
          </section>
        ))}
      </article>
    </Shell>
  )
}
