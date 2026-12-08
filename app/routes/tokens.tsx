import { Code, Link, Text } from '@kanso-labs/kanso-ui'

import { PageHeader, SectionHeading, Shell } from '../components/page'
import { pageMeta } from '../meta'
import { pageOf, sectionOf } from '../site'
import {
  type Colour,
  colours,
  family,
  product,
  type Scalar,
  typeStyles,
  type TypeStyle,
} from '../tokens'
import {
  loadNotes,
  NOTES_URL,
  productRoles,
  sample,
  stylesheet,
  versions,
} from '../tokens.server'
import type { Route } from './+types/tokens'

// The Tokens pages, built from kanso-ui's tokens.css and kanso-ui-core's
// usage notes as the site builds (see tokens.server.ts), so they list what the
// installed kanso-ui ships and follow it when it is bumped.

const FAMILIES = {
  colour: {
    description:
      "Every colour role in light and dark, with its usage note and the contrast it holds: Kanso's own, the product roles in a sample product colour, and the Material Design roles the components read today.",
  },
  'shape-and-elevation': {
    description:
      "Kanso's corners, its three shadows and the opacities of the state layers, in light and dark.",
  },
  'space-and-size': {
    description:
      "Kanso's 4px spacing grid, its control and row heights, and the sizes of icons and avatars.",
  },
  typography: {
    description:
      "Kanso's three families and its type styles, from t-hero to t-figure-small, then the Material Design roles the components read today.",
  },
} as const

type Family = keyof typeof FAMILIES

export async function loader({ params }: Route.LoaderArgs) {
  const name = params.family as Family
  if (!(name in FAMILIES)) {
    throw new Response('Not found', { status: 404 })
  }
  const notes = await loadNotes()
  const sheet = stylesheet

  const data = {
    colour: () => ({
      colours: colours(sheet, notes),
      product: {
        colours: product(
          sample.productTheme.palette,
          productRoles,
          notes,
          sample.productTheme,
        ),
        label: sample.label,
      },
    }),
    'shape-and-elevation': () => ({
      opacity: family(sheet, notes, 'kui-state-layer-opacity-'),
      radius: family(sheet, notes, 'kui-radius-'),
      shadow: family(sheet, notes, 'kui-shadow-'),
    }),
    'space-and-size': () => ({
      sizing: family(sheet, notes, 'kui-sizing-'),
      spacing: family(sheet, notes, 'kui-spacing-'),
    }),
    typography: () => ({
      faces: family(sheet, notes, 'kui-typography-font-family-'),
      styles: typeStyles(sheet, notes),
    }),
  }[name]()

  return {
    data,
    families: notes.families,
    family: name,
    notesUrl: NOTES_URL,
    versions,
  }
}

export const meta: Route.MetaFunction = ({ loaderData }) =>
  loaderData
    ? pageMeta({
        description: FAMILIES[loaderData.family].description,
        path: `tokens/${loaderData.family}`,
        title: `${pageOf(`tokens/${loaderData.family}`)!.title} tokens`,
      })
    : []

const property = (name: string) => `--${name}`

/** A value per scheme, or one value where the two are the same. */
function Values({ value }: { value: Record<'dark' | 'light', string> }) {
  return value.light === value.dark ? (
    <Code>{value.light}</Code>
  ) : (
    <>
      <span className="token__scheme">
        Light <Code>{value.light}</Code>
      </span>{' '}
      <span className="token__scheme">
        Dark <Code>{value.dark}</Code>
      </span>
    </>
  )
}

function Swatches({ value }: { value: Record<'dark' | 'light', string> }) {
  return (
    <span aria-hidden="true" className="swatches">
      <span className="swatch" style={{ background: value.light }} />
      <span
        className="swatch swatch--dark"
        style={{ background: value.dark }}
      />
    </span>
  )
}

function ColourList({ items }: { items: Colour[] }) {
  return (
    <ul className="tokens">
      {items.map((colour) => (
        <li className="token" key={colour.name}>
          <Swatches value={colour.value} />
          <div className="token__body">
            <Text block className="token__name" variant="titleSmall">
              <code>{property(`kui-color-${colour.name}`)}</code>
            </Text>
            <Text block variant="bodySmall">
              <Values value={colour.value} />
            </Text>
            {colour.contrast ? (
              <Text block variant="bodySmall">
                Contrast {colour.contrast.ground}:{' '}
                <span className="token__scheme">
                  light {colour.contrast.ratio.light ?? 'n/a'}
                </span>
                ,{' '}
                <span className="token__scheme">
                  dark {colour.contrast.ratio.dark ?? 'n/a'}
                </span>
              </Text>
            ) : null}
            {colour.note ? (
              <Text block tone="muted" variant="bodyMedium">
                {colour.note}
              </Text>
            ) : null}
          </div>
        </li>
      ))}
    </ul>
  )
}

function RoleTable({ items }: { items: Colour[] }) {
  return (
    // A wide table scrolls in its own box, which the keyboard can reach.
    <div
      aria-label="Material Design roles, table"
      className="prose__table"
      role="region"
      tabIndex={0}
    >
      <table className="role-table">
        <thead>
          <tr>
            <th scope="col">Role</th>
            <th scope="col">Takes</th>
            <th scope="col">Light</th>
            <th scope="col">Dark</th>
          </tr>
        </thead>
        <tbody>
          {items.map((colour) => (
            <tr key={colour.name}>
              <th scope="row">
                <code>{property(`kui-color-${colour.name}`)}</code>
              </th>
              <td>
                {colour.alias ? <code>{colour.alias}</code> : 'its own value'}
              </td>
              <td>
                <code>{colour.value.light}</code>
              </td>
              <td>
                <code>{colour.value.dark}</code>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

function ScalarList({
  items,
  visual,
}: {
  items: Scalar[]
  visual?: (token: Scalar) => React.ReactNode
}) {
  return (
    <ul className="tokens">
      {items.map((token) => (
        <li className="token" key={token.name}>
          {visual ? (
            <span aria-hidden="true" className="token__visual">
              {visual(token)}
            </span>
          ) : null}
          <div className="token__body">
            <Text block className="token__name" variant="titleSmall">
              <code>{property(token.name)}</code>
            </Text>
            <Text block variant="bodySmall">
              <Values value={token.value} />
            </Text>
            {token.note ? (
              <Text block tone="muted" variant="bodyMedium">
                {token.note}
              </Text>
            ) : null}
          </div>
        </li>
      ))}
    </ul>
  )
}

function StyleList({ items }: { items: TypeStyle[] }) {
  return (
    <ul className="tokens">
      {items.map((style) => (
        <li className="token token--type" key={style.name}>
          <div className="token__body">
            <span
              className="type-sample"
              style={{
                fontFamily: `var(--${style.property}-font)`,
                fontSize: `var(--${style.property}-size)`,
                fontWeight: `var(--${style.property}-weight)`,
                letterSpacing: `var(--${style.property}-tracking)`,
                lineHeight: `var(--${style.property}-line-height)`,
              }}
            >
              {style.sample}
            </span>
            <Text block className="token__name" variant="titleSmall">
              <code>{style.name}</code>
            </Text>
            <Text block variant="bodySmall">
              {['size', 'line-height', 'weight', 'tracking']
                .filter((key) => style.properties[key])
                .map((key) => `${key} ${style.properties[key]}`)
                .join(' · ')}
            </Text>
            {style.usage ? (
              <Text block tone="muted" variant="bodyMedium">
                {style.usage}
              </Text>
            ) : null}
          </div>
        </li>
      ))}
    </ul>
  )
}

const kanso = <T extends { kanso: boolean }>(items: T[], own: boolean) =>
  items.filter((item) => item.kanso === own)

export default function Tokens({ loaderData }: Route.ComponentProps) {
  const { data, families, family: name, notesUrl, versions } = loaderData
  const path = `tokens/${name}`
  const page = pageOf(path)!
  const sections: { id: string; title: string; body: React.ReactNode }[] = []

  if ('colours' in data) {
    sections.push(
      {
        body: <ColourList items={data.colours.filter((c) => !c.alias)} />,
        id: 'kanso',
        title: "Kanso's colours",
      },
      {
        body: (
          <>
            <Text block variant="bodyLarge">
              The roles a product sets, here in the sample product colour,{' '}
              {data.product.label.toLowerCase()}, kanso-ui-core&rsquo;s{' '}
              <Code>demoProductThemes.{data.product.label.toLowerCase()}</Code>,
              which belongs to no product. Each product supplies its own through{' '}
              <Code>defineProductTheme</Code>, which checks every pair against
              Kanso&rsquo;s contrast targets in both schemes. Every role that
              follows these, <Code>kui-color-primary</Code> and the focus ring
              among them, follows the product; every other colour stays the
              base&rsquo;s.
            </Text>
            <ColourList
              items={data.product.colours.map((colour) => ({
                alias: null,
                contrast: null,
                ...colour,
              }))}
            />
          </>
        ),
        id: 'product',
        title: 'The product roles, in a sample',
      },
      {
        body: (
          <>
            <Text block variant="bodyLarge">
              The roles kanso-ui&rsquo;s components read today, each the Kanso
              colour it takes until its component moves to Kanso&rsquo;s own.
            </Text>
            <RoleTable items={data.colours.filter((c) => c.alias)} />
          </>
        ),
        id: 'material',
        title: 'Material Design roles',
      },
    )
  }
  if ('styles' in data) {
    sections.push(
      {
        body: <ScalarList items={data.faces} />,
        id: 'families',
        title: 'Families',
      },
      {
        body: <StyleList items={kanso(data.styles, true)} />,
        id: 'kanso',
        title: "Kanso's type styles",
      },
      {
        body: <StyleList items={kanso(data.styles, false)} />,
        id: 'material',
        title: 'Material Design roles',
      },
    )
  }
  if ('spacing' in data) {
    const bar = (token: Scalar) => (
      <span className="bar" style={{ inlineSize: token.value.light }} />
    )
    const box = (token: Scalar) => (
      <span
        className="box"
        style={{
          blockSize: `min(${token.value.light}, 56px)`,
          inlineSize: `min(${token.value.light}, 56px)`,
        }}
      />
    )
    sections.push(
      {
        body: (
          <>
            <Text block variant="bodyLarge">
              {families.spacing}
            </Text>
            <ScalarList items={kanso(data.spacing, true)} visual={bar} />
          </>
        ),
        id: 'spacing',
        title: 'Spacing',
      },
      {
        body: (
          <>
            <Text block variant="bodyLarge">
              {families.sizing}
            </Text>
            <ScalarList items={kanso(data.sizing, true)} visual={box} />
          </>
        ),
        id: 'sizing',
        title: 'Sizing',
      },
      {
        body: (
          <ScalarList
            items={[
              ...kanso(data.spacing, false),
              ...kanso(data.sizing, false),
            ]}
          />
        ),
        id: 'material',
        title: 'Material Design steps',
      },
    )
  }
  if ('radius' in data) {
    sections.push(
      {
        body: (
          <>
            <Text block variant="bodyLarge">
              {families.radius}
            </Text>
            <ScalarList
              items={kanso(data.radius, true)}
              visual={(token) => (
                <span
                  className="box"
                  style={{ borderRadius: `var(--${token.name})` }}
                />
              )}
            />
          </>
        ),
        id: 'radius',
        title: 'Corners',
      },
      {
        body: (
          <>
            <Text block variant="bodyLarge">
              {families.shadow}
            </Text>
            <ScalarList
              items={kanso(data.shadow, true)}
              visual={(token) => (
                <span
                  className="box box--raised"
                  style={{ boxShadow: `var(--${token.name})` }}
                />
              )}
            />
          </>
        ),
        id: 'shadow',
        title: 'Shadows',
      },
      {
        body: (
          <>
            <Text block variant="bodyLarge">
              {families.opacity}
            </Text>
            <ScalarList items={kanso(data.opacity, true)} />
          </>
        ),
        id: 'opacity',
        title: 'State layers',
      },
      {
        body: (
          <ScalarList
            items={[
              ...kanso(data.radius, false),
              ...kanso(data.shadow, false),
              ...kanso(data.opacity, false),
            ]}
          />
        ),
        id: 'material',
        title: 'Material Design steps',
      },
    )
  }

  return (
    <Shell
      current={path}
      headings={sections.map((section) => ({
        id: section.id,
        level: 2,
        text: section.title,
      }))}
      section={sectionOf(path)}
    >
      <article className="article">
        <PageHeader
          eyebrow="Tokens"
          lede={FAMILIES[name].description}
          title={page.title}
        >
          <Text block tone="muted" variant="bodyMedium">
            Read from kanso-ui {versions.kansoUi}&rsquo;s{' '}
            <Code>tokens.css</Code>, whose tokens are kanso-ui-core{' '}
            {versions.core}&rsquo;s, with the{' '}
            <Link href={notesUrl} tone="inherit" underline="always">
              usage notes of that release
            </Link>
            . Contrast is measured here, as WCAG 2 defines it.
          </Text>
        </PageHeader>
        {sections.map((section) => (
          <section
            aria-labelledby={section.id}
            className="group"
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
