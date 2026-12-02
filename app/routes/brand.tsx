import {
  Button,
  Card,
  Code,
  Link,
  Stack,
  Tag,
  Text,
} from '@kanso-labs/kanso-ui'
import { useEffect, type ReactNode } from 'react'

import {
  ANCHORS,
  BRAND_REPOSITORY,
  description,
  file,
  forms,
  type Image,
  imageFiles,
  images,
  logoMasters,
  ZIP,
} from '../brand'
import { contrast, type Swatch, swatches } from '../brand.server'
import type { Route } from './+types/brand'
import { Logo } from '../components/brand'
import { PageHeader, Shell } from '../components/page'
import type { Heading } from '../markdown'
import { pageMeta } from '../meta'
import { href, sectionOf } from '../site'

import '../styles/brand.css'

// The Brand section: the Kanso Labs brand, as kanso-labs/brand states it, one
// page for each section of brand.kansolabs.org's one page. The words are the
// brand's, copied from its page; see app/brand.ts. Every file is served from
// public/brand/, at the path it had there.

/** Each page's heading and the lede under it, the brand's own. */
const pages: Record<string, { lede: ReactNode; title: string }> = {
  'clear-space': {
    lede: (
      <>
        Leave at least <strong>x</strong> clear on every side of a lockup or the
        wordmark, where x is the height of the K. Around the mark alone, leave
        half the leaf’s height. Nothing comes inside it: no text, no edge, no
        other mark.
      </>
    ),
    title: 'Clear space and minimum size',
  },
  colour: {
    lede: (
      <>
        Ink on paper, and the greys between. Colour on a Kanso Labs page comes
        only from what a product brings. Each colour names the kanso-ui token
        kansolabs.org sets it on; the data is{' '}
        <Link
          href={file('colors/palette.json')}
          tone="primary"
          underline="always"
        >
          <Code>colors/palette.json</Code>
        </Link>
        .
      </>
    ),
    title: 'Colour',
  },
  downloads: {
    lede: 'Every file in the brand in one archive: the logo in every form and version, the icons and social images, the palette, the fonts and the guidelines.',
    title: 'Downloads',
  },
  icons: {
    lede: 'The leaf on a white tile, so it reads on any tab bar or launcher, and the avatar, store and link-preview images.',
    title: 'Icons and social images',
  },
  logo: {
    lede: 'Each form comes as an SVG master and PNGs with transparent grounds, named by their width in pixels, in full colour, one colour and reversed. Scale the SVG rather than a PNG.',
    title: 'Logo',
  },
  products: {
    lede: 'Kanso Labs is the maker. A product keeps its own name and, if it has one, its own mark and colours; the Kanso Labs logo appears beside it only to sign it, never inside it.',
    title: 'Products under the brand',
  },
  type: {
    lede: 'The three faces kanso-ui’s type roles are drawn for, all under the SIL Open Font License 1.1: free to use, embed and ship.',
    title: 'Type',
  },
  usage: {
    lede: 'The logo is only ever ink, black or white, whole, and on a quiet ground.',
    title: 'Using the logo',
  },
}

/** The words of a lede, for a page's description and its card. */
const plain: Record<string, string> = {
  'clear-space':
    'Leave at least x clear on every side of a lockup or the wordmark, where x is the height of the K. Around the mark alone, leave half the leaf’s height. Nothing comes inside it: no text, no edge, no other mark.',
  colour:
    'Ink on paper, and the greys between. Colour on a Kanso Labs page comes only from what a product brings.',
}

export const descriptionOf = (page: string) =>
  plain[page] ??
  (typeof pages[page]?.lede === 'string' ? (pages[page].lede as string) : '')

export function loader({ params }: Route.LoaderArgs) {
  const page = params.page ?? ''
  if (page && !pages[page]) throw new Response('Not found', { status: 404 })
  // The palette is read from its file at build time, for the one page that
  // shows it.
  return page === 'colour' ? { contrast, page, swatches } : { page }
}

export const meta: Route.MetaFunction = ({ loaderData }) => {
  if (!loaderData) return []
  const { page } = loaderData
  return page
    ? pageMeta({
        description: descriptionOf(page),
        path: `brand/${page}`,
        site: 'Kanso Labs',
        title: `${pages[page]!.title} · Brand`,
      })
    : pageMeta({
        description,
        path: 'brand',
        site: 'Kanso Labs',
        title: 'Brand',
      })
}

// kanso-ui's Button has no `download` prop, so the attribute is set on the
// link it renders once it is drawn. Without it the file still opens.
function DownloadButton({
  children,
  href,
  size,
  variant,
}: {
  children: ReactNode
  href: string
  size?: 'xs'
  variant: 'filled' | 'outlined' | 'tonal'
}) {
  const name = href.split('/').pop() ?? ''
  return (
    <Button
      href={href}
      ref={(link) => link?.setAttribute('download', name)}
      size={size}
      variant={variant}
    >
      {children}
    </Button>
  )
}

// A row of downloads for one asset: the master first, then each PNG.
function Downloads({
  label,
  links,
}: {
  label: string
  links: { href: string; text: string }[]
}) {
  return (
    <Stack aria-label={`Download ${label}`} gap="xs" render={<div />}>
      <Text tone="muted" variant="labelMedium">
        Download
      </Text>
      <div className="brand-downloads">
        {links.map((link, i) => (
          <DownloadButton
            href={link.href}
            key={link.href}
            size="xs"
            variant={i === 0 ? 'tonal' : 'outlined'}
          >
            {link.text}
          </DownloadButton>
        ))}
      </div>
    </Stack>
  )
}

function LogoPage() {
  const masters = logoMasters()
  return (
    <div className="brand-groups">
      {forms.map((form) => (
        <section
          aria-labelledby={form.file}
          className="brand-group"
          key={form.file}
        >
          <Stack gap="sm">
            <Text id={form.file} render={<h2 />} variant="headlineSmall">
              {form.name}
            </Text>
            <Text block tone="muted" variant="bodyLarge">
              {form.use}
            </Text>
          </Stack>
          <div className="brand-grid">
            {masters
              .filter((m) => m.form === form)
              .map(({ png, svg, version }) => (
                <Card
                  className="brand-asset"
                  key={svg}
                  padding="none"
                  variant="outlined"
                >
                  <div
                    className={`brand-asset__preview${form.file.startsWith('kanso-labs-mark') ? ' brand-asset__preview--mark' : ''}`}
                    style={{ background: version.ground }}
                  >
                    <img
                      alt={`${form.name}, ${version.name.toLowerCase()}`}
                      src={file(svg)}
                    />
                  </div>
                  <Stack className="brand-asset__body" gap="lg">
                    <Stack gap="xxs">
                      <Text render={<h3 />} variant="titleMedium">
                        {version.name}
                      </Text>
                      <Text block tone="muted" variant="bodyMedium">
                        {version.use}
                      </Text>
                    </Stack>
                    <Downloads
                      label={`${form.name}, ${version.name}`}
                      links={[
                        { href: file(svg), text: 'SVG' },
                        ...form.sizes.map((size) => ({
                          href: file(png(size)),
                          text: `${size}`,
                        })),
                      ]}
                    />
                  </Stack>
                </Card>
              ))}
          </div>
        </section>
      ))}
    </div>
  )
}

function ClearSpacePage() {
  const sizes = [
    ['Horizontal lockup', '128 px wide', '32 mm wide'],
    ['Stacked lockup', '96 px wide', '24 mm wide'],
    ['Wordmark', '96 px wide', '24 mm wide'],
    ['Mark', '49 px wide and up', '12 mm wide'],
    ['Mark, small sizes', '16 to 48 px', 'Not for print'],
  ]
  return (
    <>
      <div className="brand-clear">
        <div className="brand-clear__box">
          <span className="brand-clear__label">x</span>
          <img
            alt="The horizontal lockup inside its clear space"
            src={file('logo/svg/kanso-labs-horizontal.svg')}
          />
        </div>
      </div>
      <Stack gap="md">
        <Text id="minimum-size" render={<h2 />} variant="headlineSmall">
          Minimum size
        </Text>
        <div
          aria-label="Minimum sizes"
          className="brand-table-scroll"
          role="region"
          tabIndex={0}
        >
          <table className="brand-table">
            <caption className="visually-hidden">Minimum sizes</caption>
            <thead>
              <tr>
                <th scope="col">Form</th>
                <th scope="col">On screen</th>
                <th scope="col">In print</th>
              </tr>
            </thead>
            <tbody>
              {sizes.map(([form, screen, print]) => (
                <tr key={form}>
                  <th scope="row">{form}</th>
                  <td>{screen}</td>
                  <td>{print}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <Text block tone="muted" variant="bodyMedium">
          Below these sizes the cap of LABS falls under 6 px, and the wordmark’s
          hairlines and the leaf’s line under a pixel. Scale every lockup whole.
        </Text>
      </Stack>
    </>
  )
}

function ImageCards({ group }: { group: Image['group'] }) {
  return (
    <div className="brand-grid brand-grid--wide">
      {images
        .filter((image) => image.group === group)
        .map((image) => {
          const preview = image.outputs.at(-1)!.file
          const pixel = /favicon-(16|48)\.png$/.test(preview)
          return (
            <Card
              className="brand-asset"
              key={image.name}
              padding="none"
              variant="outlined"
            >
              <div className="brand-asset__preview brand-asset__preview--checker">
                <img
                  alt={image.name}
                  className={pixel ? 'brand-asset__pixel' : undefined}
                  src={file(preview)}
                />
              </div>
              <Stack className="brand-asset__body" gap="lg">
                <Stack gap="xxs">
                  <Text render={<h3 />} variant="titleMedium">
                    {image.name}
                  </Text>
                  <Text block tone="muted" variant="bodyMedium">
                    {image.use}
                  </Text>
                </Stack>
                <Downloads
                  label={image.name}
                  links={imageFiles(image).map((f) => ({
                    href: file(f),
                    text: f.split('/').pop() ?? f,
                  }))}
                />
              </Stack>
            </Card>
          )
        })}
    </div>
  )
}

function IconsPage() {
  return (
    <>
      <Stack gap="lg">
        <Text id="app-and-web-icons" render={<h2 />} variant="headlineSmall">
          App and web icons
        </Text>
        <ImageCards group="icons" />
      </Stack>
      <Stack gap="sm">
        <Text id="in-a-pages-head" render={<h2 />} variant="headlineSmall">
          In a page’s head
        </Text>
        <pre
          aria-label="Icon links for a page’s head"
          className="snippet"
          role="region"
          tabIndex={0}
        >
          <code>{`<link rel="icon" href="/favicon.ico" sizes="48x48">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="manifest" href="/site.webmanifest">`}</code>
        </pre>
      </Stack>
      <Stack gap="lg">
        <Text
          id="avatars-stores-and-social-cards"
          render={<h2 />}
          variant="headlineSmall"
        >
          Avatars, stores and social cards
        </Text>
        <ImageCards group="social" />
      </Stack>
    </>
  )
}

function SwatchCard({ swatch }: { swatch: Swatch }) {
  return (
    <Card className="brand-swatch" padding="none" variant="outlined">
      <div className="brand-swatch__chip" style={{ background: swatch.hex }} />
      <Stack className="brand-swatch__body" gap="sm">
        <Text render={<h3 />} variant="titleMedium">
          {swatch.name}
        </Text>
        <Text variant="bodyMedium">
          <Code>{swatch.hex}</Code> · <Code>rgb({swatch.rgb})</Code>
        </Text>
        <Text block tone="muted" variant="bodyMedium">
          {swatch.description}
        </Text>
        {swatch.tokens.map((t) => (
          <Stack gap="xxs" key={t.scheme}>
            <Text tone="muted" variant="labelSmall">
              {t.scheme === 'light' ? 'Light scheme' : 'Dark scheme'}
            </Text>
            {t.names.map((n) => (
              <Text block key={n} tone="muted" variant="bodySmall">
                <Code className="brand-token">{n}</Code>
              </Text>
            ))}
          </Stack>
        ))}
      </Stack>
    </Card>
  )
}

type Palette = {
  contrast: typeof contrast
  swatches: typeof swatches
}

function ColourPage({ contrast, swatches }: Palette) {
  return (
    <>
      <Stack gap="lg">
        <Text id="core" render={<h2 />} variant="headlineSmall">
          Core
        </Text>
        <div className="brand-grid">
          {swatches.core.map((s) => (
            <SwatchCard key={s.id} swatch={s} />
          ))}
        </div>
      </Stack>
      <Stack gap="lg">
        <Text id="supporting-greys" render={<h2 />} variant="headlineSmall">
          Supporting greys
        </Text>
        <div className="brand-grid">
          {swatches.support.map((s) => (
            <SwatchCard key={s.id} swatch={s} />
          ))}
        </div>
      </Stack>
      <Stack gap="lg">
        <Stack gap="xs">
          <Text id="contrast" render={<h2 />} variant="headlineSmall">
            Contrast
          </Text>
          <Text block variant="bodyLarge">
            Every pairing the brand uses, against WCAG 2.2 AA: 4.5:1 for text,
            3:1 for large text, a control’s border and the logo. The build fails
            if one falls short.
          </Text>
        </Stack>
        <div
          aria-label="Contrast pairs"
          className="brand-table-scroll"
          role="region"
          tabIndex={0}
        >
          <table className="brand-table brand-table--wide">
            <caption className="visually-hidden">Contrast pairs</caption>
            <thead>
              <tr>
                <th scope="col">Sample</th>
                <th scope="col">Pair</th>
                <th scope="col">Used for</th>
                <th scope="col">Ratio</th>
                <th scope="col">AA</th>
              </tr>
            </thead>
            <tbody>
              {contrast.map((c) => (
                <tr key={`${c.fg}${c.bg}`}>
                  <td>
                    {c.needs < 4.5 && !c.use.startsWith('Text') ? (
                      // A 3:1 pair is for borders and the logo, not text, so
                      // its sample is a line, not letters.
                      <span
                        aria-hidden="true"
                        className="brand-pair brand-pair--line"
                        style={{ background: c.bg, color: c.fg }}
                      />
                    ) : (
                      <span
                        className="brand-pair"
                        style={{ background: c.bg, color: c.fg }}
                      >
                        Aa
                      </span>
                    )}
                  </td>
                  <td>
                    <Code>{c.fg}</Code> on <Code>{c.bg}</Code>
                  </td>
                  <td>{c.use}</td>
                  <td>{c.ratio.toFixed(2)}:1</td>
                  <td>
                    <Tag tone="positive" variant="outlined">
                      Passes {c.needs}:1
                    </Tag>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Stack>
    </>
  )
}

const faces = [
  {
    designers: 'Commercial Type, Greg Gazdowicz',
    family: 'brand',
    files: [
      'typography/fonts/roboto-serif/roboto-serif-latin-opsz-normal.woff2',
      'typography/fonts/roboto-serif/OFL.txt',
    ],
    name: 'Roboto Serif',
    role: 'The wordmark, display, headlines and large titles',
    text: 'The wordmark is Roboto Serif 400 at optical size 144, outlined in the logo files. In text it is set light, 300, and 350 for headlines.',
    url: 'https://fonts.google.com/specimen/Roboto+Serif',
  },
  {
    designers: 'Font Bureau, David Berlow and others',
    family: 'plain',
    files: [
      'typography/fonts/roboto-flex/roboto-flex-latin-opsz-normal.woff2',
      'typography/fonts/roboto-flex/OFL.txt',
    ],
    name: 'Roboto Flex',
    role: 'Text, interface and labels',
    text: 'Everything else: body, buttons, captions.',
    url: 'https://fonts.google.com/specimen/Roboto+Flex',
  },
  {
    designers: 'Christian Robertson',
    family: 'mono',
    files: [
      'typography/fonts/roboto-mono/roboto-mono-latin-wght-normal.woff2',
      'typography/fonts/roboto-mono/OFL.txt',
    ],
    name: 'Roboto Mono',
    role: 'Code',
    text: 'Code, tokens and anything to be copied exactly.',
    url: 'https://fonts.google.com/specimen/Roboto+Mono',
  },
]

function TypePage() {
  return (
    <div className="brand-grid brand-grid--wide">
      {faces.map((face) => (
        <Card className="brand-face" key={face.name} variant="outlined">
          <Stack gap="lg">
            <Text tone="muted" variant="labelLarge">
              {face.role}
            </Text>
            <span className={`brand-specimen brand-specimen--${face.family}`}>
              {face.name}
            </span>
            <Text block tone="muted" variant="bodyMedium">
              {face.text} Token:{' '}
              <Code>{`--kui-typography-font-family-${face.family}`}</Code>
            </Text>
            <Text block tone="muted" variant="bodySmall">
              {face.designers} · SIL Open Font License 1.1
            </Text>
            <div className="brand-downloads">
              <DownloadButton
                href={file(face.files[0]!)}
                size="xs"
                variant="tonal"
              >
                WOFF2
              </DownloadButton>
              <DownloadButton
                href={file(face.files[1]!)}
                size="xs"
                variant="outlined"
              >
                OFL.txt
              </DownloadButton>
              <Button href={face.url} size="xs" variant="text">
                Google Fonts
              </Button>
            </div>
          </Stack>
        </Card>
      ))}
    </div>
  )
}

const rules: {
  do: boolean
  ground: 'night' | 'white'
  image: string
  style?: string
  text: string
}[] = [
  {
    do: true,
    ground: 'white',
    image: 'logo/svg/kanso-labs-horizontal.svg',
    text: 'Use full colour on paper or white, with its clear space.',
  },
  {
    do: true,
    ground: 'night',
    image: 'logo/svg/kanso-labs-horizontal-reversed.svg',
    text: 'Use the reversed logo on night or any dark, quiet ground.',
  },
  {
    do: true,
    ground: 'white',
    image: 'logo/svg/kanso-labs-mark.svg',
    text: 'Use the mark alone where the name is already said nearby.',
  },
  {
    do: false,
    ground: 'white',
    image: 'logo/svg/kanso-labs-horizontal.svg',
    style: 'stretch',
    text: 'Stretch, squash or skew it.',
  },
  {
    do: false,
    ground: 'white',
    image: 'logo/svg/kanso-labs-horizontal.svg',
    style: 'recolour',
    text: 'Recolour it, a product’s colour included. The logo has no hue.',
  },
  {
    do: false,
    ground: 'white',
    image: 'logo/svg/kanso-labs-horizontal.svg',
    style: 'shadow',
    text: 'Add shadows, glows, outlines or gradients.',
  },
  {
    do: false,
    ground: 'white',
    image: 'logo/svg/kanso-labs-horizontal.svg',
    style: 'rotate',
    text: 'Rotate it or set it at an angle.',
  },
  {
    do: false,
    ground: 'white',
    image: 'logo/svg/kanso-labs-horizontal.svg',
    style: 'busy',
    text: 'Place it on a busy photograph or pattern.',
  },
  {
    do: false,
    ground: 'white',
    image: 'logo/svg/kanso-labs-wordmark.svg',
    style: 'retype',
    text: 'Retype the wordmark, or set it in another weight or spacing. Use the files.',
  },
]

function UsagePage() {
  return (
    <ul className="brand-grid brand-rules">
      {rules.map((rule) => (
        <li key={rule.text}>
          <Card className="brand-rule" padding="none" variant="outlined">
            <div
              className={`brand-rule__preview brand-rule__preview--${rule.ground}${rule.style ? ` brand-rule--${rule.style}` : ''}`}
            >
              {rule.style === 'retype' ? (
                <span aria-hidden="true" className="brand-rule__retyped">
                  KANSO LABS
                </span>
              ) : (
                <img alt="" src={file(rule.image)} />
              )}
            </div>
            <Stack className="brand-asset__body" gap="sm">
              <div>
                <Tag tone={rule.do ? 'positive' : 'negative'} variant="filled">
                  {rule.do ? 'Do' : 'Don’t'}
                </Tag>
              </div>
              <Text block variant="bodyMedium">
                {rule.text}
              </Text>
            </Stack>
          </Card>
        </li>
      ))}
    </ul>
  )
}

function ProductsPage() {
  return (
    <div className="brand-grid brand-grid--two">
      <Card variant="outlined">
        <Stack gap="lg">
          <Text id="own-identity" render={<h2 />} variant="headlineSmall">
            A product with its own identity
          </Text>
          <Text block tone="muted" variant="bodyLarge">
            Its mark, palette and app icon are set and shipped from the
            product’s own repository. It never takes the leaf, and the leaf
            never takes its colours.
          </Text>
          <Text block tone="muted" variant="bodyLarge">
            Kanso Labs signs it as the developer: the store developer name and
            icon, and “by Kanso Labs” in an About screen or a site footer, in
            Roboto Flex.
          </Text>
        </Stack>
      </Card>
      <Card variant="outlined">
        <Stack gap="lg">
          <Stack gap="xxs">
            <Text id="kanso-ui" render={<h2 />} variant="headlineSmall">
              Kanso and Kanso UI
            </Text>
            <Text tone="muted" variant="bodyMedium">
              by Kanso Labs
            </Text>
          </Stack>
          <Text block tone="muted" variant="bodyLarge">
            Kanso, the design system, and Kanso UI, the libraries that implement
            it, are part of Kanso Labs, with no mark of their own. They are
            written in words, never in the logo’s spaced capitals, and the leaf
            goes beside no name but Kanso Labs. This site alone signs itself
            with the leaf, “Kanso” and “Design system by Kanso Labs” under it.
          </Text>
          <Text block tone="muted" variant="bodyLarge">
            Their default theme is kanso-ui’s own palette; a library’s demo
            colours are not Kanso Labs colours.
          </Text>
        </Stack>
      </Card>
    </div>
  )
}

function DownloadsPage() {
  return (
    <>
      <div>
        <DownloadButton href={ZIP} variant="filled">
          Download everything (ZIP)
        </DownloadButton>
      </div>
      <Text block variant="bodyLarge">
        The logo and the rest of the brand are Kanso Labs’ own and are not open
        source: use them as they are, to refer to Kanso Labs and its projects.
        The fonts are under the SIL Open Font License, and the code that builds
        the files under MIT.{' '}
        <Link href={file('LICENSE.md')} tone="primary" underline="always">
          LICENSE.md
        </Link>{' '}
        has the terms.
      </Text>
    </>
  )
}

const bodies: Record<string, (palette: Palette) => ReactNode> = {
  'clear-space': ClearSpacePage,
  colour: ColourPage,
  downloads: DownloadsPage,
  icons: IconsPage,
  logo: LogoPage,
  products: ProductsPage,
  type: TypePage,
  usage: UsagePage,
}

/** The headings each page's contents list, where it has more than one. */
const contents: Record<string, Heading[]> = {
  colour: [
    { id: 'core', level: 2, text: 'Core' },
    { id: 'supporting-greys', level: 2, text: 'Supporting greys' },
    { id: 'contrast', level: 2, text: 'Contrast' },
  ],
  icons: [
    { id: 'app-and-web-icons', level: 2, text: 'App and web icons' },
    { id: 'in-a-pages-head', level: 2, text: 'In a page’s head' },
    {
      id: 'avatars-stores-and-social-cards',
      level: 2,
      text: 'Avatars, stores and social cards',
    },
  ],
  logo: forms.map((form) => ({ id: form.file, level: 2, text: form.name })),
}

// brand.kansolabs.org was one page, its sections anchors on it. A link to
// one, such as /#colour, reaches here as /brand#colour, by the redirect from
// the old address, and goes on to the page that section became.
function useAnchorForwarding() {
  useEffect(() => {
    const to = ANCHORS[window.location.hash.slice(1)]
    if (to) window.location.replace(to)
  }, [])
}

function Overview() {
  useAnchorForwarding()
  const section = sectionOf('brand')!
  return (
    <>
      <div className="brand-hero">
        <PageHeader
          lede={
            <>
              <em>Kanso</em>, <span lang="ja">簡素</span>, is simplicity through
              elimination. The brand keeps to it: one mark, a tea leaf drawn in
              one line, ink on paper, with no colour of its own. Every file is
              here, with the few rules that keep it what it is.
            </>
          }
          title="The Kanso Labs brand"
        >
          <Stack direction="row" gap="md" wrap>
            <DownloadButton href={ZIP} variant="filled">
              Download everything
            </DownloadButton>
            <Button href={BRAND_REPOSITORY} variant="outlined">
              View on GitHub
            </Button>
          </Stack>
        </PageHeader>
        <div className="brand-hero__mark">
          <Logo
            form="stacked"
            label="The Kanso Labs logo: a tea leaf over the name KANSO, with LABS under it"
          />
        </div>
      </div>
      <ul className="card-grid">
        {section.pages.map((page) => {
          const id = page.path.split('/')[1]!
          return (
            <li key={page.path}>
              <Card className="card-link" variant="outlined">
                <Stack gap="sm">
                  <Text render={<h2 />} variant="titleLarge">
                    <Link
                      href={href(page.path)}
                      tone="inherit"
                      underline="hover"
                    >
                      {pages[id]!.title}
                    </Link>
                  </Text>
                  <Text block tone="muted" variant="bodyMedium">
                    {descriptionOf(id)}
                  </Text>
                </Stack>
              </Card>
            </li>
          )
        })}
      </ul>
    </>
  )
}

export default function BrandPage({ loaderData }: Route.ComponentProps) {
  const { page } = loaderData
  const palette = 'swatches' in loaderData ? (loaderData as Palette) : undefined
  const path = page ? `brand/${page}` : 'brand'
  const section = sectionOf('brand')
  const Body = bodies[page]

  return (
    <Shell current={path} headings={contents[page]} section={section}>
      <article className="article article--wide brand">
        {Body ? (
          <>
            <PageHeader
              eyebrow="Brand"
              lede={pages[page]!.lede}
              title={pages[page]!.title}
            />
            <Body {...(palette as Palette)} />
          </>
        ) : (
          <Overview />
        )}
      </article>
    </Shell>
  )
}
