// Kanso's components, in the seven groups the design system files them under,
// and what each one is in kanso-ui today.
//
// The group and the one-line subtitle are the design system's own, from the
// `@dsCard` comment that opens each `content/components/<Name>/preview.html`;
// `catalogue.test.ts` holds this list to those files, so a component added to
// the content, or regrouped there, fails the test until it is listed here.

export const groups = [
  'Actions',
  'Selection',
  'Inputs',
  'Content',
  'Status',
  'Feedback',
  'Navigation',
] as const

export type Group = (typeof groups)[number]

export type Component = {
  group: Group
  /**
   * The kanso-ui component that implements it. Every entry has one today; null
   * is for a component the design system draws before kanso-ui builds it,
   * whose page and card are then marked "Designed, coming to kanso-ui".
   */
  kansoUi: string | null
  /**
   * For such a component, what stands in for it meanwhile, in the
   * implementation page's own words, where that page names something. No
   * entry has one today.
   */
  meanwhile?: string
  /** The folder under content/components, and the component's Kanso name. */
  name: string
  slug: string
  subtitle: string
  title: string
}

const entry = (
  name: string,
  group: Group,
  subtitle: string,
  kansoUi: string | null,
  // The page's title in sentence case, as Kanso writes every title, unless
  // the name is an initialism.
  title = sentence(name),
  meanwhile?: string,
): Component => ({
  group,
  kansoUi,
  ...(meanwhile ? { meanwhile } : {}),
  name,
  slug: name.replace(/([a-z])([A-Z])/g, '$1-$2').toLowerCase(),
  subtitle,
  title,
})

function sentence(name: string) {
  const words = name.replace(/([a-z])([A-Z])/g, '$1 $2')
  return words.charAt(0) + words.slice(1).toLowerCase()
}

export const catalogue: Component[] = [
  entry('Button', 'Actions', 'Six variants, four sizes', 'Button'),
  entry(
    'ButtonGroup',
    'Actions',
    'A row of pills and the two-up',
    'ButtonGroup',
  ),
  entry('Fab', 'Actions', 'Add on phones, ink on the web', 'Fab', 'FAB'),
  entry(
    'IconButton',
    'Actions',
    'Plain, tonal, ink, outline, toggle',
    'IconButton',
  ),
  entry('Link', 'Actions', 'Underlined, inline or quiet', 'Link'),
  entry(
    'Checkbox',
    'Selection',
    'Checked, mixed and disabled, in a group',
    'Checkbox',
  ),
  entry('Chip', 'Selection', 'Filter, assist and input', 'Chip'),
  entry(
    'GlyphPicker',
    'Selection',
    'One glyph from a small set',
    'GlyphPicker',
  ),
  entry(
    'RadioGroup',
    'Selection',
    'One choice, with a disabled option',
    'RadioGroup',
  ),
  entry(
    'SegmentedControl',
    'Selection',
    'One choice, outlined when selected',
    'SegmentedButton',
  ),
  entry('Slider', 'Selection', 'Focus length, value always in text', 'Slider'),
  entry('Switch', 'Selection', 'On, off and disabled', 'Switch'),
  entry(
    'SearchField',
    'Inputs',
    'Pill search named by aria-label',
    'SearchField',
  ),
  entry(
    'Calendar',
    'Inputs',
    'A month to pick from, with marked days',
    'Calendar',
  ),
  entry('Select', 'Inputs', 'Native select with a trail icon', 'Select'),
  entry(
    'TextField',
    'Inputs',
    'Label above, helper, error, amount, multiline',
    'TextField',
  ),
  entry('Avatar', 'Content', 'Sizes, styles, stack and persona', 'Avatar'),
  entry('Badge', 'Content', 'Status in words, colour second', 'Badge'),
  entry('Card', 'Content', 'Default, web, flush and flat', 'Card'),
  entry('Divider', 'Content', 'Hairline and the now line', 'Separator'),
  // kanso-ui has StatusMark and InlineAlert since 0.56.0, Figure and
  // SpotlightCard since 0.57.0, NavigationPane since 0.60.0, and Timeline,
  // Highlight and GlyphPicker since 0.62.0.
  entry('Figure', 'Content', 'Hero, display and signed figures', 'Figure'),
  entry(
    'Highlight',
    'Content',
    'The searched-for term, marked in results',
    'Highlight',
  ),
  entry('ListItem', 'Content', 'Statement, day and web rows', 'ListItem'),
  entry(
    'SpotlightCard',
    'Content',
    'The one thing that needs you now',
    'SpotlightCard',
  ),
  entry('Table', 'Content', 'The timeline as a compact table', 'Table'),
  entry('Timeline', 'Content', 'The day in time order, with now', 'Timeline'),
  entry('InlineAlert', 'Status', 'Icon, bold lead, short text', 'InlineAlert'),
  entry('Meter', 'Status', 'A value against a known total', 'Meter'),
  entry(
    'ProgressIndicator',
    'Status',
    'Bars and spinners while work runs',
    'ProgressIndicator',
  ),
  entry(
    'StatusMark',
    'Status',
    'The shape is the kind, the drawing is the state',
    'StatusMark',
  ),
  entry('Dialog', 'Feedback', 'One question before going on', 'Dialog'),
  entry('EmptyState', 'Feedback', 'No files yet, one next step', 'EmptyState'),
  entry('Sheet', 'Feedback', 'A short task over the page', 'Sheet'),
  entry('Snackbar', 'Feedback', 'A brief confirmation with Undo', 'Snackbar'),
  entry(
    'Tooltip',
    'Feedback',
    'Names an icon button on hover or focus',
    'Tooltip',
  ),
  entry('AppBar', 'Navigation', 'Web app bar and phone top bars', 'AppBar'),
  entry(
    'Breadcrumbs',
    'Navigation',
    'Payments › Projects › Studio',
    'Breadcrumbs',
  ),
  entry('Menu', 'Navigation', 'Project options on shadow-2', 'Menu'),
  entry(
    'NavigationBar',
    'Navigation',
    'Phone bar, five destinations',
    'NavigationBar',
  ),
  entry(
    'NavigationPane',
    'Navigation',
    'Web side pane with groups',
    'NavigationPane',
  ),
  entry('Tabs', 'Navigation', 'Payments, members and settings', 'Tabs'),
]

export function componentBySlug(slug: string) {
  return catalogue.find((component) => component.slug === slug)
}
