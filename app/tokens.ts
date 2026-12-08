// Reads the tokens the Tokens pages list out of kanso-ui's own `tokens.css`,
// the stylesheet every app that themes kanso-ui reads, so the pages show what
// an app gets from the version installed here rather than a copy that could
// fall behind it. Nothing here touches the file system or the network, so the
// tests can hand it any stylesheet; `tokens.server.ts` hands it the real one.

export type Scheme = 'dark' | 'light'

/** Every custom property, by name without the leading `--`. */
export type Declarations = Record<string, string>

export type Stylesheet = {
  /** The base: `:root`, and `:root` again under `prefers-color-scheme`. */
  root: Record<Scheme, Declarations>
}

/**
 * A product's colours in each scheme: what a `ProductTheme`'s `changes`
 * holds, every colour the product moves, by name without the leading `--`.
 * tokens.css holds no product, so they come from the theme itself.
 */
export type ProductColours = Record<Scheme, Declarations>

/** A `ProductTheme`'s `changes`, as declarations. */
export function productColours(
  changes: Record<Scheme, Readonly<Record<string, string | undefined>>>,
): ProductColours {
  const read = (map: Readonly<Record<string, string | undefined>>) =>
    Object.fromEntries(
      Object.entries(map).flatMap(([property, value]) =>
        value === undefined ? [] : [[property.replace(/^--/, ''), value]],
      ),
    )
  return { dark: read(changes.dark), light: read(changes.light) }
}

function declarations(block: string): Declarations {
  const found: Declarations = {}
  // A value runs to the semicolon, across lines where it wraps.
  for (const match of block.matchAll(/--([a-z0-9-]+):\s*([^;]+);/g)) {
    found[match[1]!] = match[2]!.replace(/\s+/g, ' ').trim()
  }
  return found
}

/** The text between the brace after `start` and the brace that closes it. */
function body(css: string, start: number) {
  const open = css.indexOf('{', start)
  let depth = 0
  for (let index = open; index < css.length; index++) {
    if (css[index] === '{') depth++
    if (css[index] === '}' && --depth === 0) {
      return css.slice(open + 1, index)
    }
  }
  throw new Error('tokens.css: a block never closes')
}

function find(css: string, selector: string, dark: boolean) {
  const media = '@media (prefers-color-scheme: dark)'
  let from = 0
  for (;;) {
    const at = css.indexOf(selector, from)
    if (at === -1) {
      throw new Error(`tokens.css: no ${selector} block`)
    }
    // A block inside the dark media query sits after an unclosed `@media`.
    const before = css.slice(0, at)
    const opened = before.lastIndexOf(media)
    const inside = opened !== -1 && before.slice(opened).split('}').length <= 2
    if (inside === dark && css.slice(at + selector.length).match(/^\s*\{/)) {
      return declarations(body(css, at))
    }
    from = at + selector.length
  }
}

export function parse(css: string): Stylesheet {
  return {
    root: {
      dark: find(css, ':root', true),
      light: find(css, ':root', false),
    },
  }
}

/** A value with every `var()` that names a declared property replaced. */
export function resolve(value: string, all: Declarations, depth = 0): string {
  if (depth > 8) return value
  return value.replace(
    /var\(--([a-z0-9-]+)(?:,\s*([^)]*))?\)/g,
    (whole, name: string, fallback?: string) =>
      all[name] !== undefined
        ? resolve(all[name]!, all, depth + 1)
        : (fallback ?? whole),
  )
}

// Contrast, as WCAG 2 defines it -------------------------------------------

function channel(value: number) {
  const c = value / 255
  return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4
}

/** The colour as red, green and blue, or null if it is not an opaque hex. */
export function rgb(hex: string): [number, number, number] | null {
  const match = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(hex.trim())
  if (!match) return null
  const digits =
    match[1]!.length === 3
      ? [...match[1]!].map((digit) => digit + digit).join('')
      : match[1]!
  return [0, 2, 4].map((at) => parseInt(digits.slice(at, at + 2), 16)) as [
    number,
    number,
    number,
  ]
}

function luminance([r, g, b]: [number, number, number]) {
  return 0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b)
}

/** The contrast ratio of two opaque colours, or null if either is not one. */
export function contrast(a: string, b: string) {
  const first = rgb(a)
  const second = rgb(b)
  if (!first || !second) return null
  const [light, dark] = [luminance(first), luminance(second)].sort(
    (x, y) => y - x,
  )
  return (light! + 0.05) / (dark! + 0.05)
}

/** A ratio as Kanso's notes write one: one decimal, rounded down. */
export function ratio(value: number) {
  return `${(Math.floor(value * 10) / 10).toFixed(1)}:1`
}

// What the pages list ------------------------------------------------------

export type Notes = {
  families: Record<string, string>
  styles: Record<string, { sample?: string; usage?: string }>
  tokens: Record<string, string>
}

export type Colour = {
  /** The Kanso colour a Material Design role takes, or null for Kanso's own. */
  alias: string | null
  /** The ground its contrast is measured on, and the ratio in each scheme. */
  contrast: { ground: string; ratio: Record<Scheme, string | null> } | null
  name: string
  note: string
  value: Record<Scheme, string>
}

/** The Kanso colour a role's note says it takes: "… Kanso: `kui-color-paper`." */
function aliasOf(note: string) {
  const match = /Kanso: `kui-color-([a-z0-9-]+)`\.?\s*$/.exec(note)
  return match ? match[1]! : null
}

/**
 * The ground a colour's contrast is measured on. An `on-` colour is read on
 * its fill; a colour that has an `on-` partner is a fill, measured with that
 * partner on it; anything else is measured on paper, the page.
 */
export function groundOf(name: string, names: Set<string>) {
  if (name.startsWith('on-')) {
    const fill = name.slice(3)
    if (names.has(fill)) return { ground: fill, text: name }
    const trimmed = fill.replace(/-(muted|variant)$/, '')
    if (names.has(trimmed)) return { ground: trimmed, text: name }
  }
  if (names.has(`on-${name}`)) return { ground: name, text: `on-${name}` }
  if (name === 'paper') return { ground: 'paper', text: 'ink' }
  return { ground: 'paper', text: name }
}

export function colours(sheet: Stylesheet, notes: Notes): Colour[] {
  const prefix = 'kui-color-'
  const names = Object.keys(sheet.root.light)
    .filter((name) => name.startsWith(prefix))
    .map((name) => name.slice(prefix.length))
  const known = new Set(names)

  return names.map((name) => {
    const note = notes.tokens[`${prefix}${name}`] ?? ''
    const value = {
      dark: resolve(sheet.root.dark[`${prefix}${name}`] ?? '', sheet.root.dark),
      light: resolve(
        sheet.root.light[`${prefix}${name}`] ?? '',
        sheet.root.light,
      ),
    }
    const pair = groundOf(name, known)
    const measure = (scheme: Scheme) => {
      const get = (token: string) => sheet.root[scheme][`${prefix}${token}`]
      const text = get(pair.text)
      const ground = get(pair.ground)
      const found = text && ground ? contrast(text, ground) : null
      return found === null ? null : ratio(found)
    }
    const measured = { dark: measure('dark'), light: measure('light') }

    return {
      alias: aliasOf(note),
      contrast:
        measured.light || measured.dark
          ? {
              ground:
                pair.text === name
                  ? `on ${pair.ground}`
                  : `${pair.text} on ${pair.ground}`,
              ratio: measured,
            }
          : null,
      name,
      note,
      value,
    }
  })
}

/**
 * A product's colours: each of the product roles, in the order the library
 * lists them, in both schemes, with the usage note of the role it fills.
 * Roles are named as the palette names them, `onAccent`, and listed as the
 * tokens are, `on-accent`. A role the palette leaves out, such as `ring`,
 * which then keeps its default, shows the value the theme draws it in.
 */
export function product(
  palette: Record<Scheme, Readonly<Record<string, string>>>,
  roles: readonly string[],
  notes: Pick<Notes, 'tokens'>,
  drawn?: Record<Scheme, Readonly<Record<string, string>>>,
) {
  return roles.map((role) => {
    const name = role.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`)
    return {
      name,
      note: notes.tokens[`kui-color-${name}`] ?? '',
      value: {
        dark: palette.dark[role] ?? drawn?.dark[`--kui-color-${name}`] ?? '',
        light: palette.light[role] ?? drawn?.light[`--kui-color-${name}`] ?? '',
      },
    }
  })
}

/**
 * The base's value of each colour a product moves, as one `--kui-*` map for
 * both schemes: `light-dark()` where they differ. Handed to a ThemeScope's
 * `theme`, it keeps the base's colours inside a page drawn in a product's.
 */
export function baseOf(sheet: Stylesheet, colours: ProductColours) {
  const { dark, light } = sheet.root
  return Object.fromEntries(
    Object.keys(colours.light).map((name) => {
      const inLight = resolve(light[name] ?? '', light)
      const inDark = resolve(dark[name] ?? light[name] ?? '', dark)
      return [
        `--${name}`,
        inLight === inDark ? inLight : `light-dark(${inLight}, ${inDark})`,
      ]
    }),
  )
}

export type Scalar = {
  /** Whether it is one of Kanso's own steps, `kanso` in its name. */
  kanso: boolean
  name: string
  note: string
  value: Record<Scheme, string>
}

/** Every token of a family that is not a colour, such as `spacing`. */
export function family(
  sheet: Stylesheet,
  notes: Notes,
  prefix: string,
): Scalar[] {
  return Object.keys(sheet.root.light)
    .filter((name) => name.startsWith(prefix))
    .map((name) => ({
      kanso: name.slice(prefix.length).startsWith('kanso-'),
      name,
      note: notes.tokens[name] ?? '',
      value: {
        dark: resolve(
          sheet.root.dark[name] ?? sheet.root.light[name]!,
          sheet.root.dark,
        ),
        light: resolve(sheet.root.light[name]!, sheet.root.light),
      },
    }))
}

export type TypeStyle = {
  /** Whether it is one of Kanso's own styles, `t-hero` to `t-figure-small`. */
  kanso: boolean
  /** The prefix of the style's custom properties, `kui-typography-t-hero`. */
  property: string
  /** The style's values, by property: `size`, `weight`… */
  properties: Record<string, string>
  name: string
  sample: string
  usage: string
}

const camel = (name: string) =>
  name.replace(/-([a-z])/g, (_, letter: string) => letter.toUpperCase())

/**
 * Every type style the stylesheet declares: Kanso's own, `t-hero` to
 * `t-figure-small`, and then the Material Design roles the components read
 * today, each with the note and the sample the design system gives it.
 */
export function typeStyles(sheet: Stylesheet, notes: Notes): TypeStyle[] {
  const prefix = 'kui-typography-'
  const styles = new Map<string, Record<string, string>>()
  for (const name of Object.keys(sheet.root.light)) {
    if (!name.startsWith(prefix)) continue
    const match = /^(.+)-(font|size|weight|line-height|tracking)$/.exec(
      name.slice(prefix.length),
    )
    if (!match || match[1]!.startsWith('font-family')) continue
    const [, style, property] = match
    const entry = styles.get(style!) ?? {}
    entry[property!] = resolve(sheet.root.light[name]!, sheet.root.light)
    styles.set(style!, entry)
  }
  return [...styles]
    .map(([style, properties]) => {
      const kanso = style.startsWith('t-')
      const note = notes.styles[kanso ? style : camel(style)]
      return {
        kanso,
        name: style,
        property: `${prefix}${style}`,
        properties,
        sample: note?.sample ?? 'Mark as done',
        usage: note?.usage ?? '',
      }
    })
    .sort((a, b) => Number(b.kanso) - Number(a.kanso))
}
