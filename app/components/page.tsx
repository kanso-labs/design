import { Breadcrumbs, Code, Link, Separator, Text } from '@kanso-labs/kanso-ui'
import type { ReactNode } from 'react'
import Markdown, { type Components } from 'react-markdown'
import rehypeSlug from 'rehype-slug'
import remarkGfm from 'remark-gfm'

import type { Heading } from '../markdown'
import { componentBySlug } from '../catalogue'
import { href, neighbours, pageOf, type Section } from '../site'
import { Icon } from './marks'
import { SectionLinks } from './site'

// The frame of every page inside a section: the section's side navigation,
// the page itself as the document's <main>, and its contents. On a phone the
// side navigation is the header's menu instead, and the contents are left
// out, since the page is one column to scroll.

export function Shell({
  children,
  current,
  headings = [],
  section,
  trail = [],
}: {
  children: ReactNode
  current: string
  headings?: Heading[]
  section: Section | undefined
  /** Steps after the page's own in the breadcrumbs, such as a tab. */
  trail?: string[]
}) {
  return (
    <div className="shell">
      {section ? (
        <nav aria-label={section.title} className="side-nav">
          <SectionLinks current={current} section={section} />
        </nav>
      ) : null}
      {/* Pagefind indexes what is inside <main> on the site's pages, and
          nothing of the header, the navigation or the footer. */}
      <main className="shell__main" data-pagefind-body id="main" tabIndex={-1}>
        <Crumbs current={current} section={section} trail={trail} />
        {children}
        <Neighbours current={current} />
      </main>
      {headings.length > 1 ? <Contents headings={headings} /> : null}
    </div>
  )
}

/** Where the page sits: home, its section, a component's group, the page. */
function Crumbs({
  current,
  section,
  trail,
}: {
  current: string
  section: Section | undefined
  trail: string[]
}) {
  const page = pageOf(current)
  const component = current.startsWith('components/')
    ? componentBySlug(current.split('/')[1]!)
    : undefined
  const steps = [
    { href: '/', title: 'Home' },
    ...(section && section.path !== current
      ? [
          {
            href: section.index
              ? href(section.path)
              : href(section.pages[0]!.path),
            title: section.title,
          },
        ]
      : []),
    ...(component
      ? [
          {
            href: `${href('components')}#${component.group.toLowerCase()}`,
            title: component.group,
          },
        ]
      : []),
    ...(page
      ? [
          {
            href: trail.length ? href(page.path) : undefined,
            title: page.title,
          },
        ]
      : []),
    ...trail.map((title) => ({ href: undefined, title })),
  ]
  // The section's own page is the last step when it is the page itself.
  if (section && section.path === current)
    steps.push({ href: undefined, title: section.title })

  return (
    <div className="crumbs" data-pagefind-ignore>
      <Breadcrumbs aria-label="Breadcrumbs">
        {steps.map((step, index) => (
          // React Aria builds the trail as a collection, keyed by id: an
          // item without one is drawn again over the first when the page
          // hydrates.
          <Breadcrumbs.Item
            href={index === steps.length - 1 ? undefined : step.href}
            id={`${index}-${step.title}`}
            key={`${index}-${step.title}`}
          >
            {step.title}
          </Breadcrumbs.Item>
        ))}
      </Breadcrumbs>
    </div>
  )
}

/** The pages before and after this one in its section. */
function Neighbours({ current }: { current: string }) {
  const { next, previous } = neighbours(current)
  if (!next && !previous) return null
  return (
    <nav
      aria-label="Previous and next"
      className="neighbours"
      data-pagefind-ignore
    >
      {previous ? (
        <a className="neighbours__link" href={href(previous.path)} rel="prev">
          <Icon name="arrow_back" />
          <span>
            <span className="neighbours__label">Previous</span>
            <span className="neighbours__title">{previous.title}</span>
          </span>
        </a>
      ) : (
        <span />
      )}
      {next ? (
        <a
          className="neighbours__link neighbours__link--next"
          href={href(next.path)}
          rel="next"
        >
          <span>
            <span className="neighbours__label">Next</span>
            <span className="neighbours__title">{next.title}</span>
          </span>
          <Icon name="arrow_forward" />
        </a>
      ) : null}
    </nav>
  )
}

function Contents({ headings }: { headings: Heading[] }) {
  return (
    <nav aria-labelledby="contents-title" className="contents">
      <Text
        block
        id="contents-title"
        render={<h2 />}
        tone="muted"
        variant="labelLarge"
      >
        On this page
      </Text>
      <ul className="contents__list">
        {headings
          .filter((heading) => heading.level === 2)
          .map((heading) => (
            <li key={heading.id}>
              <a className="contents__link" href={`#${heading.id}`}>
                {heading.text}
              </a>
            </li>
          ))}
      </ul>
    </nav>
  )
}

/** The page's title block: an eyebrow naming the section, then the title. */
export function PageHeader({
  children,
  eyebrow,
  lede,
  title,
}: {
  children?: ReactNode
  eyebrow?: string
  lede?: ReactNode
  title: string
}) {
  return (
    <header className="page-header">
      {eyebrow ? (
        <Text block tone="muted" variant="labelLarge">
          {eyebrow}
        </Text>
      ) : null}
      <Text
        className="page-header__title"
        render={<h1 />}
        variant="displaySmall"
      >
        {title}
      </Text>
      {lede ? (
        <Text
          block
          className="page-header__lede"
          tone="muted"
          variant="bodyLarge"
        >
          {typeof lede === 'string' ? withJapanese(lede) : lede}
        </Text>
      ) : null}
      {children}
    </header>
  )
}

/** A heading inside a page that is not drawn from Markdown. */
export function SectionHeading({
  children,
  id,
}: {
  children: string
  id: string
}) {
  return (
    <Text id={id} render={<h2 />} variant="headlineSmall">
      {children}
    </Text>
  )
}

// Kanso's name and Daily's colour are written in Japanese, 簡素 and 藍. Each
// run of Japanese is marked as such, so a reader's browser picks the
// Japanese forms, from the Kanso Han face in styles/theme.css.
const JAPANESE = /([\u3040-\u30ff\u3400-\u9fff]+)/

/** The text, each run of Japanese in it in a `lang="ja"` span. */
export function withJapanese(text: string): ReactNode {
  const parts = text.split(JAPANESE)
  return parts.length === 1
    ? text
    : parts.map((part, index) =>
        index % 2 ? (
          <span key={index} lang="ja">
            {part}
          </span>
        ) : (
          part
        ),
      )
}

type Node = {
  children?: Node[]
  properties?: Record<string, unknown>
  tagName?: string
  type: string
  value?: string
}

const textOf = (node: Node): string =>
  node.type === 'text'
    ? (node.value ?? '')
    : (node.children ?? []).map(textOf).join('')

/** The same, in Markdown's tree, for the words copied from the design system. */
function rehypeJapanese() {
  return (tree: Node) => {
    const walk = (node: Node) => {
      if (!node.children || node.tagName === 'code' || node.tagName === 'pre') {
        return
      }
      node.children = node.children.flatMap((child): Node[] => {
        if (child.type !== 'text' || !JAPANESE.test(child.value ?? '')) {
          walk(child)
          return [child]
        }
        return child
          .value!.split(JAPANESE)
          .filter(Boolean)
          .map((part) =>
            JAPANESE.test(part)
              ? {
                  children: [{ type: 'text', value: part }],
                  properties: { lang: 'ja' },
                  tagName: 'span',
                  type: 'element',
                }
              : { type: 'text', value: part },
          )
      })
    }
    walk(tree)
  }
}

/**
 * Names each table and code block after the heading it sits under, so the
 * regions they scroll in are told apart: "Spacing, table", not "Table" three
 * times over. A second one under the same heading is numbered.
 */
function rehypeRegionNames() {
  return (tree: Node) => {
    let heading = ''
    const seen = new Map<string, number>()
    const walk = (node: Node) => {
      if (node.tagName && /^h[1-6]$/.test(node.tagName)) {
        heading = textOf(node).trim()
      } else if (node.tagName === 'table' || node.tagName === 'pre') {
        const kind = node.tagName === 'table' ? 'table' : 'code'
        const base = heading
          ? `${heading}, ${kind}`
          : kind === 'table'
            ? 'Table'
            : 'Code'
        const count = (seen.get(base) ?? 0) + 1
        seen.set(base, count)
        node.properties = {
          ...node.properties,
          dataRegion: count > 1 ? `${base} ${count}` : base,
        }
        return
      }
      node.children?.forEach(walk)
    }
    walk(tree)
  }
}

type Named = { node?: { properties?: Record<string, unknown> } }
const regionOf = (props: Named, fallback: string) =>
  String(props.node?.properties?.dataRegion ?? fallback)

// Each Markdown element drawn as the kanso-ui component that plays its part, as
// kansolabs.org draws its guidelines, so the design system's words read in its
// own type and colour.
const components: Components = {
  a: ({ children, href }) => (
    <Link href={href ?? ''} tone="primary" underline="always">
      {children}
    </Link>
  ),
  code: ({ children, className }) =>
    className || String(children).includes('\n') ? (
      <code className={className}>{children}</code>
    ) : (
      <Code>{children}</Code>
    ),
  // A code block scrolls in its own box, so a long line never widens the page.
  pre: ({ children, ...props }) => (
    <pre
      aria-label={regionOf(props, 'Code')}
      className="snippet"
      role="region"
      tabIndex={0}
    >
      {children}
    </pre>
  ),
  h2: ({ children, id }) => (
    <Text id={id} render={<h2 />} variant="headlineSmall">
      {children}
    </Text>
  ),
  h3: ({ children, id }) => (
    <Text id={id} render={<h3 />} variant="titleLarge">
      {children}
    </Text>
  ),
  hr: () => <Separator />,
  p: ({ children }) => (
    <Text block variant="bodyLarge">
      {children}
    </Text>
  ),
  // A wide table scrolls in its own box, which the keyboard can reach.
  table: ({ children, ...props }) => (
    <div
      aria-label={regionOf(props, 'Table')}
      className="prose__table"
      role="region"
      tabIndex={0}
    >
      <table>{children}</table>
    </div>
  ),
}

export function Prose({ children }: { children: string }) {
  return (
    <div className="prose">
      <Markdown
        components={components}
        rehypePlugins={[rehypeSlug, rehypeRegionNames, rehypeJapanese]}
        remarkPlugins={[remarkGfm]}
      >
        {children}
      </Markdown>
    </div>
  )
}
