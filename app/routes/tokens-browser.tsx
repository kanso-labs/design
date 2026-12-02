import {
  Card,
  Code,
  IconButton,
  Link,
  SearchField,
  Select,
  ListBox,
  Stack,
  Text,
} from '@kanso-labs/kanso-ui'
import { useMemo, useState } from 'react'

import { Icon } from '../components/marks'
import { PageHeader, Shell } from '../components/page'
import { pageMeta } from '../meta'
import { href, sectionOf } from '../site'
import { colours, resolve } from '../tokens'
import {
  loadNotes,
  NOTES_URL,
  sample,
  sampleColours,
  stylesheet,
  versions,
} from '../tokens.server'
import type { Route } from './+types/tokens-browser'

// Every token kanso-ui ships, in one list to search: its value in light and
// dark, the sample product colour's where a product sets it, its usage note,
// and a button that copies it. Read from kanso-ui's tokens.css and kanso-ui-core's notes as the site
// builds, as the family pages are.

const FAMILIES = [
  { id: 'colour', prefix: 'kui-color-', title: 'Colour' },
  { id: 'typography', prefix: 'kui-typography-', title: 'Typography' },
  { id: 'spacing', prefix: 'kui-spacing-', title: 'Spacing' },
  { id: 'sizing', prefix: 'kui-sizing-', title: 'Sizing' },
  { id: 'radius', prefix: 'kui-radius-', title: 'Corners' },
  { id: 'shadow', prefix: 'kui-shadow-', title: 'Shadows' },
  { id: 'state', prefix: 'kui-state-layer-opacity-', title: 'State layers' },
] as const

type Token = {
  dark: string
  family: string
  kanso: boolean
  light: string
  name: string
  note: string
  product: { dark: string; light: string } | null
}

export async function loader() {
  const notes = await loadNotes()
  const sheet = stylesheet
  const material = new Set(
    colours(sheet, notes)
      .filter((colour) => colour.alias)
      .map((colour) => `kui-color-${colour.name}`),
  )
  const tokens: Token[] = Object.keys(sheet.root.light).flatMap((name) => {
    const family = FAMILIES.find((candidate) =>
      name.startsWith(candidate.prefix),
    )
    if (!family) return []
    const light = resolve(sheet.root.light[name]!, sheet.root.light)
    const dark = resolve(
      sheet.root.dark[name] ?? sheet.root.light[name]!,
      sheet.root.dark,
    )
    const product = sampleColours.light[name]
      ? {
          dark: sampleColours.dark[name] ?? sampleColours.light[name]!,
          light: sampleColours.light[name]!,
        }
      : null
    const kanso =
      family.id === 'colour'
        ? !material.has(name)
        : name.includes('-kanso-') ||
          name.startsWith('kui-typography-t-') ||
          name.startsWith('kui-typography-font-family-')
    return [
      {
        dark,
        family: family.id,
        kanso,
        light,
        name,
        note: notes.tokens[name] ?? '',
        product,
      },
    ]
  })
  return { notesUrl: NOTES_URL, sample: sample.label, tokens, versions }
}

export const meta: Route.MetaFunction = () =>
  pageMeta({
    description: sectionOf('tokens')!.description,
    path: 'tokens',
    title: 'Tokens',
  })

const isColour = (value: string) =>
  /^(#[0-9a-f]{3,8}|rgba?\([^()]*\))$/i.test(value)

function Value({ value }: { value: string }) {
  return (
    <span className="spec-value">
      {isColour(value) ? (
        <span
          aria-hidden="true"
          className="swatch swatch--small"
          style={{ background: value }}
        />
      ) : null}
      <code>{value}</code>
    </span>
  )
}

/** Copies `var(--name)`, and says so where a screen reader hears it. */
function Copy({
  name,
  onCopied,
}: {
  name: string
  onCopied: (name: string) => void
}) {
  return (
    <IconButton
      aria-label={`Copy --${name}`}
      onPress={() => {
        void navigator.clipboard
          ?.writeText(`var(--${name})`)
          .then(() => onCopied(name))
      }}
      size="xs"
      variant="standard"
    >
      <Icon name="content_copy" />
    </IconButton>
  )
}

export default function TokensBrowser({ loaderData }: Route.ComponentProps) {
  const { notesUrl, sample, tokens, versions } = loaderData
  const [query, setQuery] = useState('')
  const [family, setFamily] = useState<string>('all')
  const [origin, setOrigin] = useState<string>('kanso')
  const [copied, setCopied] = useState('')

  const shown = useMemo(() => {
    const words = query.toLowerCase().split(/\s+/).filter(Boolean)
    return tokens.filter(
      (token) =>
        (family === 'all' || token.family === family) &&
        (origin === 'all' || token.kanso === (origin === 'kanso')) &&
        words.every((word) =>
          `${token.name} ${token.note} ${token.light}`
            .toLowerCase()
            .includes(word),
        ),
    )
  }, [family, origin, query, tokens])

  const section = sectionOf('tokens')!

  return (
    <Shell current="tokens" section={section}>
      <article className="article article--wide">
        <PageHeader lede={section.description} title="Tokens">
          <Text block tone="muted" variant="bodyMedium">
            {tokens.length} tokens, read from kanso-ui {versions.kansoUi}
            &rsquo;s <Code>tokens.css</Code>, whose tokens are kanso-ui-core{' '}
            {versions.core}&rsquo;s, with the{' '}
            <Link href={notesUrl} tone="inherit" underline="always">
              usage notes of that release
            </Link>
            . Each family also has a page of its own:{' '}
            {section.pages.map((page, index) => (
              <span key={page.path}>
                {index ? ', ' : ''}
                <Link href={href(page.path)} tone="inherit" underline="always">
                  {page.title.toLowerCase()}
                </Link>
              </span>
            ))}
            . The sample column is each colour a product moves, in the sample
            product colour, {sample.toLowerCase()}, which belongs to no product:
            each product supplies its own through{' '}
            <Code>defineProductTheme</Code>.
          </Text>
        </PageHeader>
        <Card className="token-filters" variant="filled">
          <div className="token-filters__row">
            <SearchField
              label="Search the tokens"
              onChange={setQuery}
              placeholder="accent, spacing, shadow"
              value={query}
            />
            <Select
              label="Family"
              onChange={(key) => setFamily(String(key))}
              options={
                <>
                  <ListBox.Item id="all">Every family</ListBox.Item>
                  {FAMILIES.map((item) => (
                    <ListBox.Item id={item.id} key={item.id}>
                      {item.title}
                    </ListBox.Item>
                  ))}
                </>
              }
              value={family}
            />
            <Select
              label="Tokens"
              onChange={(key) => setOrigin(String(key))}
              options={
                <>
                  <ListBox.Item id="kanso">Kanso&rsquo;s own</ListBox.Item>
                  <ListBox.Item id="material">
                    Material Design roles
                  </ListBox.Item>
                  <ListBox.Item id="all">Both</ListBox.Item>
                </>
              }
              value={origin}
            />
          </div>
        </Card>
        <Stack gap="sm">
          <Text aria-live="polite" block tone="muted" variant="bodySmall">
            {copied ? `Copied var(--${copied}). ` : ''}
            {shown.length} of {tokens.length} tokens
          </Text>
          <div
            aria-label="Tokens"
            className="prose__table"
            role="region"
            tabIndex={0}
          >
            <table className="props-table token-table">
              <thead>
                <tr>
                  <th scope="col">Token</th>
                  <th scope="col">Light</th>
                  <th scope="col">Dark</th>
                  <th scope="col">Sample: {sample.toLowerCase()}</th>
                  <th scope="col">Usage</th>
                </tr>
              </thead>
              <tbody>
                {shown.map((token) => (
                  <tr key={token.name}>
                    <th scope="row">
                      <span className="token-table__name">
                        <code>--{token.name}</code>
                        <Copy name={token.name} onCopied={setCopied} />
                      </span>
                    </th>
                    <td>
                      <Value value={token.light} />
                    </td>
                    <td>
                      {token.dark === token.light ? (
                        'the same'
                      ) : (
                        <Value value={token.dark} />
                      )}
                    </td>
                    <td>
                      {token.product ? (
                        <Stack gap="xxs">
                          <Value value={token.product.light} />
                          {token.product.dark !== token.product.light ? (
                            <Value value={token.product.dark} />
                          ) : null}
                        </Stack>
                      ) : (
                        'the base'
                      )}
                    </td>
                    <td>{token.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Stack>
      </article>
    </Shell>
  )
}
