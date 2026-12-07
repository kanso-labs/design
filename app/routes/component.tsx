import { readFile } from 'node:fs/promises'
import { join } from 'node:path'

import { Card, Code, Stack, Tabs, Text } from '@kanso-labs/kanso-ui'
import { useEffect, useRef } from 'react'

import { componentBySlug } from '../catalogue'
import bundleCss from '../../kanso/bundle.css?raw'
import {
  asImport,
  baseClass,
  doAndDont,
  kuiOf,
  measurements,
  sections,
} from '../component-docs'
import { Icon } from '../components/marks'
import { PageHeader, Prose, SectionHeading, Shell } from '../components/page'
import { aliases, Preview } from '../components/preview'
import { loadPreview } from '../content.server'
import type { Props } from '../declarations'
import {
  nativeProps,
  REACT_NATIVE_KANSO_UI,
  webProps,
} from '../declarations.server'
import { examples } from '../examples'
import { pageMeta } from '../meta'
import { sectionOf } from '../site'
import { TABS, tabOf } from '../tabs'
import { stylesheet, versions } from '../tokens.server'
import type { Route } from './+types/component'
import { Availability } from './components'

// One component, in five tabs as Material's and Fluent's component pages
// have them. The design's words come from the Kanso design system's page for
// the component (content/components); the Code tab's from the Kanso UI
// design system's page for the kanso-ui component that implements it
// (content/kanso-ui), with its props read from each library's declarations.

const content = join(process.cwd(), 'content')

export async function loader({ params }: Route.LoaderArgs) {
  const component = componentBySlug(params.slug)
  const tab = tabOf(params.tab)
  if (!component || !tab) {
    throw new Response('Not found', { status: 404 })
  }

  const kanso = sections(
    await readFile(
      join(content, 'components', component.name, 'README.md'),
      'utf8',
    ),
  )
  const light = stylesheet.root.light
  const dark = stylesheet.root.dark
  const lede = kanso.intro.split(/\n\s*\n/)[0] ?? ''

  const base = {
    description: lede.replace(/`/g, ''),
    lede,
    slug: component.slug,
    tab: tab.path,
    // Each tab fills in its own; naming every one keeps them all on the
    // loader's type, so the page can ask for any.
    accessibility: undefined,
    code: undefined,
    overview: undefined,
    specs: undefined,
    usage: undefined,
  }

  switch (tab.path) {
    case '':
      return {
        ...base,
        overview: {
          preview: {
            body: await loadPreview(component.name),
            variables: aliases(Object.keys(light)),
          },
          whenToUse: kanso.sections['When to use'] ?? '',
        },
      }
    case 'usage':
      return {
        ...base,
        usage: {
          doAndDont: doAndDont(kanso.sections["Do and don't"]),
          provide: kanso.sections['What you provide'] ?? '',
          states: kanso.sections.States ?? '',
          variants: kanso.sections.Variants ?? '',
        },
      }
    case 'specs': {
      const names = [
        ...(kanso.sections.Tokens ?? '').matchAll(/`([a-z0-9-]+)`/g),
      ].map((match) => match[1]!)
      const cls = baseClass(kanso.sections['In code'])
      return {
        ...base,
        specs: {
          anatomy: kanso.sections.Anatomy ?? '',
          measurements: cls ? measurements(bundleCss, cls, light) : [],
          tokens: [...new Set(names)].map((name) => {
            const property = kuiOf(name, light)
            return {
              dark: property ? (dark[property] ?? light[property]!) : null,
              light: property ? light[property]! : null,
              name,
              property: property ?? null,
            }
          }),
        },
      }
    }
    case 'accessibility':
      return {
        ...base,
        accessibility: kanso.sections.Accessibility ?? '',
      }
    default: {
      const kansoUi = component.kansoUi
      const library = kansoUi
        ? sections(
            await readFile(join(content, 'kanso-ui', `${kansoUi}.md`), 'utf8'),
          )
        : null
      const example = /```(?:jsx|tsx)?\n([\s\S]*?)```/.exec(
        library?.sections.Example ?? '',
      )?.[1]
      return {
        ...base,
        code: {
          design: kanso.sections['In code'] ?? '',
          library: library
            ? {
                example: example
                  ? asImport(example, '@kanso-labs/kanso-ui').trim()
                  : null,
                intro: library.intro,
                parts: library.sections.Parts ?? '',
                props: library.sections.Props ?? '',
                provide: library.sections['What you provide'] ?? '',
              }
            : null,
          native: kansoUi ? await nativeProps(kansoUi) : null,
          versions: { native: REACT_NATIVE_KANSO_UI, web: versions.kansoUi },
          web: kansoUi ? await webProps(kansoUi) : null,
        },
      }
    }
  }
}

export const meta: Route.MetaFunction = ({ loaderData }) => {
  const component = loaderData ? componentBySlug(loaderData.slug) : undefined
  const tab = loaderData ? tabOf(loaderData.tab) : undefined
  return component && loaderData && tab
    ? pageMeta({
        description: loaderData.description,
        path: `components/${component.slug}${tab.path ? `/${tab.path}` : ''}`,
        title: tab.path
          ? `${component.title}: ${tab.title.toLowerCase()}`
          : component.title,
      })
    : []
}

type Data = Route.ComponentProps['loaderData']

function TabBar({ current, slug }: { current: string; slug: string }) {
  const bar = useRef<HTMLElement>(null)

  // On a phone the row scrolls, and a tab at its end would open out of
  // sight. The row alone is scrolled, so the page stays where it is.
  useEffect(() => {
    const row = bar.current
    const link = row?.querySelector<HTMLElement>('[aria-current]')
    if (!row || !link) return
    const box = row.getBoundingClientRect()
    const tab = link.getBoundingClientRect()
    if (tab.right > box.right) row.scrollLeft += tab.right - box.right
    else if (tab.left < box.left) row.scrollLeft -= box.left - tab.left
  }, [current])

  return (
    <nav
      aria-label="Component pages"
      className="tab-bar"
      data-pagefind-ignore
      ref={bar}
    >
      <ul>
        {TABS.map((tab) => (
          <li key={tab.path}>
            <a
              aria-current={tab.path === current ? 'page' : undefined}
              className="tab-bar__link"
              href={`/components/${slug}${tab.path ? `/${tab.path}` : ''}`}
            >
              {tab.title}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}

function Group({
  children,
  id,
  title,
}: {
  children: React.ReactNode
  id: string
  title: string
}) {
  return (
    <section aria-labelledby={id} className="group">
      <SectionHeading id={id}>{title}</SectionHeading>
      {children}
    </section>
  )
}

function Overview({
  data,
}: {
  data: NonNullable<Data['overview']> & { slug: string }
}) {
  const component = componentBySlug(data.slug)!
  const Example = examples[component.slug]
  return (
    <>
      {component.kansoUi && Example ? (
        <Group id="live" title="Live in kanso-ui">
          <Text block tone="muted" variant="bodyMedium">
            {component.kansoUi} from kanso-ui {''}
            as it draws today, in Kanso&rsquo;s tokens. Press, hover and tab
            through it: the shapes, the springs and the sizes are the
            library&rsquo;s own.
          </Text>
          <div className="example">
            <Example />
          </div>
        </Group>
      ) : null}
      <Group id="design" title="The design">
        <Text block tone="muted" variant="bodyMedium">
          {/* The second text is for a component kanso-ui has not built yet,
              which no catalogue entry is today. */}
          {component.kansoUi
            ? "The Kanso design system's own drawing of it, in HTML and CSS with kanso-ui's tokens: the look kanso-ui's component moves to with its family's release."
            : "kanso-ui does not have this component yet. This is the Kanso design system's own drawing of it, in HTML and CSS with kanso-ui's tokens."}
        </Text>
        <Preview
          body={data.preview.body}
          height={320}
          title={`${component.title}, the design`}
          variables={data.preview.variables}
        />
      </Group>
      <Group id="when-to-use" title="When to use">
        <Prose>{data.whenToUse}</Prose>
      </Group>
    </>
  )
}

function DoDont({ items }: { items: { do: string[]; dont: string[] } }) {
  return (
    <div className="do-dont">
      <Card className="do-dont__card do-dont__card--do" variant="outlined">
        <Stack gap="md">
          <Text
            className="do-dont__heading"
            render={<h3 />}
            variant="titleMedium"
          >
            <Icon name="check_circle" /> Do
          </Text>
          <ul className="do-dont__list">
            {items.do.map((item) => (
              <li key={item}>
                <Prose>{item}</Prose>
              </li>
            ))}
          </ul>
        </Stack>
      </Card>
      <Card className="do-dont__card do-dont__card--dont" variant="outlined">
        <Stack gap="md">
          <Text
            className="do-dont__heading"
            render={<h3 />}
            variant="titleMedium"
          >
            <Icon name="cancel" /> Don&rsquo;t
          </Text>
          <ul className="do-dont__list">
            {items.dont.map((item) => (
              <li key={item}>
                <Prose>{item}</Prose>
              </li>
            ))}
          </ul>
        </Stack>
      </Card>
    </div>
  )
}

function Usage({ data }: { data: NonNullable<Data['usage']> }) {
  return (
    <>
      <Group id="variants" title="Variants and sizes">
        <Prose>{data.variants}</Prose>
      </Group>
      <Group id="states" title="States">
        <Prose>{data.states}</Prose>
      </Group>
      {data.doAndDont.do.length || data.doAndDont.dont.length ? (
        <Group id="do-and-dont" title="Do and don’t">
          <DoDont items={data.doAndDont} />
        </Group>
      ) : null}
      <Group id="what-you-provide" title="What you provide">
        <Prose>{data.provide}</Prose>
      </Group>
    </>
  )
}

const isColour = (value: string | null) =>
  !!value && /^(#[0-9a-f]{3,8}|rgba?\(.*\))$/i.test(value)

function Specs({ data }: { data: NonNullable<Data['specs']> }) {
  return (
    <>
      <Group id="anatomy" title="Anatomy">
        <Prose>{data.anatomy}</Prose>
      </Group>
      {data.measurements.length ? (
        <Group id="measurements" title="Measurements">
          <Text block tone="muted" variant="bodyMedium">
            From the design&rsquo;s stylesheet, each design token with the value
            kanso-ui gives it in light.
          </Text>
          <div
            aria-label="Measurements, table"
            className="prose__table"
            role="region"
            tabIndex={0}
          >
            <table className="spec-table">
              <thead>
                <tr>
                  <th scope="col">Class</th>
                  <th scope="col">Property</th>
                  <th scope="col">Value</th>
                </tr>
              </thead>
              <tbody>
                {data.measurements.flatMap((rule) =>
                  rule.values.map((value, index) => (
                    <tr key={`${rule.selector}-${value.property}`}>
                      {index === 0 ? (
                        <th rowSpan={rule.values.length} scope="rowgroup">
                          <code>{rule.selector}</code>
                        </th>
                      ) : null}
                      <td>
                        <code>{value.property}</code>
                      </td>
                      <td>
                        <code>{value.value}</code>
                      </td>
                    </tr>
                  )),
                )}
              </tbody>
            </table>
          </div>
        </Group>
      ) : null}
      <Group id="tokens" title="Tokens used">
        <div
          aria-label="Tokens used, table"
          className="prose__table"
          role="region"
          tabIndex={0}
        >
          <table className="spec-table">
            <thead>
              <tr>
                <th scope="col">Design token</th>
                <th scope="col">In kanso-ui</th>
                <th scope="col">Light</th>
                <th scope="col">Dark</th>
              </tr>
            </thead>
            <tbody>
              {data.tokens.map((token) => (
                <tr key={token.name}>
                  <th scope="row">
                    <code>{token.name}</code>
                  </th>
                  <td>
                    {token.property ? (
                      <code>--{token.property}</code>
                    ) : (
                      'its own value'
                    )}
                  </td>
                  {(['light', 'dark'] as const).map((scheme) => (
                    <td key={scheme}>
                      {token[scheme] ? (
                        <span className="spec-value">
                          {isColour(token[scheme]) ? (
                            <span
                              aria-hidden="true"
                              className="swatch swatch--small"
                              style={{ background: token[scheme]! }}
                            />
                          ) : null}
                          <code>{token[scheme]}</code>
                        </span>
                      ) : (
                        '—'
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Group>
    </>
  )
}

/** A sentence with its `code` spans, inside a paragraph of the page's. */
function Inline({ children }: { children: string }) {
  return (
    <>
      {children
        .split(/(`[^`]+`)/)
        .map((part, index) =>
          part.startsWith('`') ? (
            <Code key={index}>{part.slice(1, -1)}</Code>
          ) : (
            part
          ),
        )}
    </>
  )
}

// Kanso keeps Material 3 Expressive's shape and motion, but not its
// oversized sizes: buttons and icon buttons go up to 56px. kanso-ui
// still accepts the larger sizes, so the tables say so.
const DEPRECATED: Record<string, Record<string, string>> = {
  Button: {
    size: 'Kanso stops at `lg`, 56px: `xl` (96px) and `xxl` (136px) are deprecated in Kanso, though kanso-ui still accepts them.',
  },
  ButtonGroup: {
    size: 'Kanso stops at `lg`, 56px: `xl` (96px) and `xxl` (136px) are deprecated in Kanso, though kanso-ui still accepts them.',
  },
  Fab: {
    size: "Kanso's FAB is the 56px one, `md`: `lg` (80px) and `xl` (96px) are deprecated in Kanso, though kanso-ui still accepts them.",
  },
  IconButton: {
    size: 'Kanso stops at `lg`, 56px: `xl` (96px) and `xxl` (136px) are deprecated in Kanso, though kanso-ui still accepts them.',
  },
}

function PropsTable({
  component,
  label,
  props,
}: {
  component: string
  label: string
  props: Props | null
}) {
  if (!props?.props.length) {
    return (
      <Text block tone="muted" variant="bodyMedium">
        Its declarations list no props of its own.
      </Text>
    )
  }
  return (
    <>
      <div
        aria-label={label}
        className="prose__table"
        role="region"
        tabIndex={0}
      >
        <table className="props-table">
          <thead>
            <tr>
              <th scope="col">Prop</th>
              <th scope="col">Type</th>
              <th scope="col">Default</th>
              <th scope="col">Description</th>
            </tr>
          </thead>
          <tbody>
            {props.props.map((prop) => (
              <tr key={prop.name}>
                <th scope="row">
                  <code>{prop.name}</code>
                  {prop.required ? (
                    <span className="props-table__required"> required</span>
                  ) : null}
                </th>
                <td>
                  <code>{prop.type}</code>
                </td>
                <td>{prop.default ? <code>{prop.default}</code> : '—'}</td>
                <td>
                  {prop.description}
                  {DEPRECATED[component]?.[prop.name] ? (
                    <span className="props-table__note">
                      {' '}
                      <strong>Deprecated sizes.</strong>{' '}
                      <Inline>{DEPRECATED[component][prop.name]!}</Inline>
                    </span>
                  ) : null}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {props.extends.length ? (
        <Text block tone="muted" variant="bodySmall">
          Also takes the props of{' '}
          {props.extends.map((name, index) => (
            <span key={name}>
              {index ? ', ' : ''}
              <Code>{name.replace(/\s+/g, ' ')}</Code>
            </span>
          ))}
          .
        </Text>
      ) : null}
    </>
  )
}

function Snippet({ children, label }: { children: string; label: string }) {
  return (
    <pre aria-label={label} className="snippet" role="region" tabIndex={0}>
      <code>{children}</code>
    </pre>
  )
}

function CodeTab({
  data,
  slug,
}: {
  data: NonNullable<Data['code']>
  slug: string
}) {
  const component = componentBySlug(slug)!
  const name = component.kansoUi
  return (
    <>
      {name && data.library ? (
        <Group id="platforms" title="Web and native">
          <Tabs defaultSelectedKey="web">
            <Tabs.List aria-label="Platform">
              <Tabs.Tab id="web">Web</Tabs.Tab>
              <Tabs.Tab id="native">Native</Tabs.Tab>
            </Tabs.List>
            <Tabs.Panel id="web">
              <Stack className="platform" gap="lg">
                <Text block variant="bodyLarge">
                  <Code>{name}</Code> in kanso-ui {data.versions.web}, for
                  React.
                </Text>
                <Snippet label={`Import ${name} from kanso-ui`}>
                  {`import { ${name} } from '@kanso-labs/kanso-ui'`}
                </Snippet>
                <Prose>{data.library.intro}</Prose>
                <Text render={<h3 />} variant="titleLarge">
                  What you provide
                </Text>
                <Prose>{data.library.provide}</Prose>
                <Text render={<h3 />} variant="titleLarge">
                  Props
                </Text>
                <PropsTable
                  component={name}
                  label={`${name} props, web`}
                  props={data.web}
                />
                {data.library.parts ? (
                  <>
                    <Text render={<h3 />} variant="titleLarge">
                      Parts
                    </Text>
                    <Prose>{data.library.parts}</Prose>
                  </>
                ) : null}
                {data.library.example ? (
                  <>
                    <Text render={<h3 />} variant="titleLarge">
                      Example
                    </Text>
                    <Snippet label={`${name} example`}>
                      {data.library.example}
                    </Snippet>
                  </>
                ) : null}
              </Stack>
            </Tabs.Panel>
            <Tabs.Panel id="native">
              {data.native ? (
                <Stack className="platform" gap="lg">
                  <Text block variant="bodyLarge">
                    <Code>{name}</Code> in react-native-kanso-ui{' '}
                    {data.versions.native}, for React Native, with
                    kanso-ui&rsquo;s name and props.
                  </Text>
                  <Snippet label={`Import ${name} from react-native-kanso-ui`}>
                    {`import { ${name} } from '@kanso-labs/react-native-kanso-ui'`}
                  </Snippet>
                  <Text render={<h3 />} variant="titleLarge">
                    Props
                  </Text>
                  <PropsTable
                    component={name}
                    label={`${name} props, native`}
                    props={data.native}
                  />
                </Stack>
              ) : (
                <Stack className="platform" gap="lg">
                  <Text block variant="bodyLarge">
                    react-native-kanso-ui {data.versions.native} does not have{' '}
                    <Code>{name}</Code> yet.
                  </Text>
                </Stack>
              )}
            </Tabs.Panel>
          </Tabs>
        </Group>
      ) : (
        // For a component kanso-ui has not built yet, which no catalogue entry
        // is today.
        <Group id="platforms" title="Web and native">
          <Text block variant="bodyLarge">
            Neither kanso-ui nor react-native-kanso-ui has this component yet.{' '}
            {component.meanwhile ? (
              <>
                <Inline>{component.meanwhile}</Inline>{' '}
              </>
            ) : null}
            The design&rsquo;s classes below are how its preview is drawn.
          </Text>
        </Group>
      )}
      <Group id="design-classes" title="The design’s classes">
        <Prose>{data.design}</Prose>
      </Group>
    </>
  )
}

const TOC: Record<string, { id: string; text: string }[]> = {
  '': [
    { id: 'live', text: 'Live in kanso-ui' },
    { id: 'design', text: 'The design' },
    { id: 'when-to-use', text: 'When to use' },
  ],
  accessibility: [{ id: 'accessibility', text: 'Accessibility' }],
  code: [
    { id: 'platforms', text: 'Web and native' },
    { id: 'design-classes', text: 'The design’s classes' },
  ],
  specs: [
    { id: 'anatomy', text: 'Anatomy' },
    { id: 'measurements', text: 'Measurements' },
    { id: 'tokens', text: 'Tokens used' },
  ],
  usage: [
    { id: 'variants', text: 'Variants and sizes' },
    { id: 'states', text: 'States' },
    { id: 'do-and-dont', text: 'Do and don’t' },
    { id: 'what-you-provide', text: 'What you provide' },
  ],
}

export default function ComponentPage({ loaderData }: Route.ComponentProps) {
  const component = componentBySlug(loaderData.slug)!
  const tab = tabOf(loaderData.tab)!
  const path = `components/${component.slug}`
  const headings = TOC[tab.path]!.filter(
    (heading) =>
      (heading.id !== 'live' ||
        (component.kansoUi && examples[component.slug])) &&
      (heading.id !== 'measurements' ||
        (loaderData.specs?.measurements.length ?? 0) > 0) &&
      (heading.id !== 'do-and-dont' ||
        (loaderData.usage?.doAndDont.do.length ?? 0) +
          (loaderData.usage?.doAndDont.dont.length ?? 0) >
          0),
  )

  return (
    <Shell
      current={path}
      headings={headings.map((heading) => ({ ...heading, level: 2 as const }))}
      section={sectionOf(path)}
      trail={tab.path ? [tab.title] : []}
    >
      <article
        className="article"
        data-pagefind-meta={`title:${component.title}${tab.path ? `, ${tab.title.toLowerCase()}` : ''}`}
      >
        <PageHeader
          eyebrow={component.group}
          lede={<Inline>{loaderData.lede}</Inline>}
          title={component.title}
        >
          <Text block variant="labelLarge">
            <Availability kansoUi={component.kansoUi} />
          </Text>
        </PageHeader>
        <TabBar current={tab.path} slug={component.slug} />
        {loaderData.overview ? (
          <Overview data={{ ...loaderData.overview, slug: component.slug }} />
        ) : null}
        {loaderData.usage ? <Usage data={loaderData.usage} /> : null}
        {loaderData.specs ? <Specs data={loaderData.specs} /> : null}
        {loaderData.accessibility !== undefined ? (
          <Group id="accessibility" title="Accessibility">
            <Prose>{loaderData.accessibility}</Prose>
          </Group>
        ) : null}
        {loaderData.code ? (
          <CodeTab data={loaderData.code} slug={component.slug} />
        ) : null}
      </article>
    </Shell>
  )
}
