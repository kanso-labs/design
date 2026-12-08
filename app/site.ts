import { catalogue } from './catalogue.ts'

// The site map: every section and every page in it, in the order the
// navigation lists them. Routes, the prerender list, the side navigation, the
// search index and the section index pages all read this one list, so a page
// added here appears in each of them.
//
// A section owns the first segment of the paths under it; `site.test.ts`
// holds every path to a single owner. Brand, which was brand.kansolabs.org,
// also serves the brand's files under /brand, from public/brand/, so no page
// of it may take a path one of those files has.

export const ORIGIN = 'https://design.kansolabs.org'
export const NAME = 'Kanso'

export type Page = {
  /** Where the page's Markdown is, under `content/`, for a guide page. */
  file?: string
  /** The page's path, without the leading slash. */
  path: string
  title: string
}

export type Section = {
  /** What the section is about, for its index page and its card. */
  description: string
  /** Material Symbols' name for the section's icon. */
  icon: string
  /**
   * Whether the section's own path is an index page listing its pages. Get
   * started has none: its path is its first page.
   */
  index: boolean
  /** The section's own path, without the leading slash. */
  path: string
  pages: Page[]
  title: string
}

const guide = (path: string, title: string, file: string): Page => ({
  file: `guide/${file}.md`,
  path,
  title,
})

export const sections: Section[] = [
  {
    description:
      'What Kanso is, how to start designing and building with it, and the five principles every case comes back to.',
    icon: 'flag',
    index: false,
    pages: [
      { file: 'overview.md', path: 'overview', title: 'Overview' },
      guide('get-started', 'Get started', 'get-started'),
      guide('principles', 'Principles', 'principles'),
    ],
    path: 'get-started',
    title: 'Get started',
  },
  {
    description:
      'The decisions every screen is built from: colour, type, shape, elevation, layout, motion, icons, words and states.',
    icon: 'palette',
    index: true,
    pages: [
      guide('foundations/accessibility', 'Accessibility', 'accessibility'),
      guide('foundations/colour', 'Colour', 'colour'),
      guide(
        'foundations/product-colours',
        'Product colours',
        'product-colours',
      ),
      guide('foundations/typography', 'Typography', 'typography'),
      guide(
        'foundations/shape-and-marks',
        'Shape and marks',
        'shape-and-marks',
      ),
      guide('foundations/elevation', 'Elevation and surfaces', 'elevation'),
      guide(
        'foundations/layout-and-density',
        'Layout and density',
        'layout-and-density',
      ),
      guide('foundations/motion', 'Motion', 'motion'),
      guide('foundations/icons', 'Iconography', 'icons'),
      guide('foundations/writing', 'Writing', 'writing'),
      guide('foundations/states', 'Interaction states', 'states'),
    ],
    path: 'foundations',
    title: 'Foundations',
  },
  {
    description:
      'The 41 components, in seven groups, each with its guidelines, specs and accessibility and, where kanso-ui has it, live examples and the code for web and phones.',
    icon: 'widgets',
    index: true,
    pages: catalogue.map((component) => ({
      path: `components/${component.slug}`,
      title: component.title,
    })),
    path: 'components',
    title: 'Components',
  },
  {
    description:
      'How the components come together for the jobs Kanso Labs products share: a spotlight, a timeline, amounts and people, quick entry, navigation and the states between.',
    icon: 'dashboard',
    index: true,
    pages: [
      guide('patterns/spotlight', 'Spotlight', 'spotlight'),
      guide('patterns/timeline', 'Timeline', 'timeline'),
      guide(
        'patterns/amounts-and-people',
        'Amounts and people',
        'amounts-and-people',
      ),
      guide('patterns/quick-entry', 'Quick entry', 'quick-entry'),
      guide('patterns/app-shell', 'App shell and navigation', 'app-shell'),
      guide(
        'patterns/empty-loading-and-errors',
        'Empty, loading and errors',
        'empty-loading-and-errors',
      ),
    ],
    path: 'patterns',
    title: 'Patterns',
  },
  {
    description:
      'Every token in light and dark, and in a sample product colour, with its usage note, read from the tokens kanso-ui ships.',
    icon: 'tune',
    index: true,
    pages: [
      { path: 'tokens/colour', title: 'Colour' },
      { path: 'tokens/typography', title: 'Typography' },
      { path: 'tokens/space-and-size', title: 'Space and size' },
      { path: 'tokens/shape-and-elevation', title: 'Shape and elevation' },
    ],
    path: 'tokens',
    title: 'Tokens',
  },
  {
    description:
      'The libraries Kanso reaches code through, where each part of it comes from, how far the code has come, and what changed.',
    icon: 'library_books',
    index: true,
    pages: [
      { path: 'resources/kanso-ui', title: 'kanso-ui' },
      {
        path: 'resources/react-native-kanso-ui',
        title: 'react-native-kanso-ui',
      },
      { path: 'resources/kanso-ui-core', title: 'kanso-ui-core' },
      guide('resources/status', 'Implementation status', 'implementation'),
      guide('resources/sources', 'Where each part comes from', 'sources'),
      guide('resources/changelog', 'Changelog', 'changelog'),
    ],
    path: 'resources',
    title: 'Resources',
  },
  // The Kanso Labs brand: the company's mark and the rules for it, which the
  // products and this site sign with. It is not part of the design language,
  // so it comes after everything Kanso is built from, as a section of its
  // own, rather than among the Foundations.
  {
    description:
      'The Kanso Labs mark, its lockups and icons, the palette and type, and the rules for using them.',
    icon: 'brand_family',
    index: true,
    pages: [
      { path: 'brand/logo', title: 'Logo' },
      { path: 'brand/clear-space', title: 'Clear space' },
      { path: 'brand/icons', title: 'Icons' },
      { path: 'brand/colour', title: 'Colour' },
      { path: 'brand/type', title: 'Type' },
      { path: 'brand/usage', title: 'Usage' },
      { path: 'brand/products', title: 'Products' },
      { path: 'brand/downloads', title: 'Downloads' },
    ],
    path: 'brand',
    title: 'Brand',
  },
]

export const GITHUB = 'https://github.com/kanso-labs'
export const REPOSITORY = `${GITHUB}/design`
export const STORYBOOK = 'https://kanso-ui.kansolabs.org'
export const BRAND = '/brand'
export const HOME = 'https://kansolabs.org'
export const PRIVACY = '/privacy'

/** Every page, in the order the navigation lists them. */
export const pages = sections.flatMap((section) => section.pages)

/** The section a path belongs to: the one that lists it, or owns its index. */
export function sectionOf(path: string) {
  const clean = path.replace(/^\/+|\/+$/g, '').replace(/\.html$/, '')
  return sections.find(
    (section) =>
      section.path === clean ||
      section.pages.some((page) => page.path === clean),
  )
}

export function pageOf(path: string) {
  const clean = path.replace(/^\/+|\/+$/g, '').replace(/\.html$/, '')
  return pages.find((page) => page.path === clean)
}

export function href(path: string) {
  return `/${path}`
}

/** The pages before and after a page in its section, for its foot. */
export function neighbours(path: string) {
  const section = sectionOf(path)
  const list = section?.pages ?? []
  const at = list.findIndex((page) => page.path === path)
  return {
    next: at === -1 ? undefined : list[at + 1],
    previous: at > 0 ? list[at - 1] : undefined,
  }
}
