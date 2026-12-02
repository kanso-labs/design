// Every pairing the brand uses, from colors/palette.json, against WCAG 2.2 AA.
// colors/README.md lists the same pairs. `npm run brand:build` fails on one
// below its threshold, and so does the site's prerender, which shows them on
// the Colour page, so a palette change that breaks one cannot reach main.
//
// It reads nothing itself: the build script and app/brand.server.ts each read
// public/brand/colors/palette.json and pass it in.

export type Token = {
  $description: string
  $extensions?: { 'org.kansolabs.kui'?: Record<string, string[]> }
  $value: string
}
export type Group = Record<string, Token>
export type Palette = { color: { core: Group; support: Group } }

export type Pair = {
  bg: string
  fg: string
  needs: number
  ratio: number
  use: string
}

// WCAG 2.2 relative luminance and contrast ratio.
function luminance(hex: string) {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4
  }) as [number, number, number]
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}

export function ratio(a: string, b: string) {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x) as [
    number,
    number,
  ]
  return (hi + 0.05) / (lo + 0.05)
}

/** Every pairing the brand uses, with its ratio and what it needs. */
export function contrastOf(palette: Palette): Pair[] {
  const { core, support } = palette.color
  const pairs: [Token, Token, number, string][] = [
    [core.ink!, core.paper!, 4.5, 'Text and the logo on paper'],
    [core.ink!, core.white!, 4.5, 'Text on cards and icon tiles'],
    [core.ink!, support.container!, 4.5, 'Text on a filled container'],
    [support.muted!, core.paper!, 4.5, 'Secondary text on paper'],
    [support.muted!, core.white!, 4.5, 'Secondary text on cards'],
    [support.outline!, core.paper!, 3, 'A control’s border on paper'],
    [core.white!, core.ink!, 4.5, 'Text and the reversed logo on ink'],
    [core.inkDark!, core.night!, 4.5, 'Text on night'],
    [core.white!, core.night!, 3, 'The reversed logo on night'],
    [support.mutedDark!, core.night!, 4.5, 'Secondary text on night'],
    [support.outlineDark!, core.night!, 3, 'A control’s border on night'],
    [
      core.inkDark!,
      support.containerDark!,
      4.5,
      'Text on a filled container, dark',
    ],
    [core.black!, core.white!, 3, 'The one-colour logo in print'],
  ]
  return pairs.map(([fg, bg, needs, use]) => ({
    bg: bg.$value,
    fg: fg.$value,
    needs,
    ratio: ratio(fg.$value, bg.$value),
    use,
  }))
}

/** Throws on the first pair below its threshold. */
export function checkContrast(pairs: Pair[]) {
  for (const c of pairs) {
    if (c.ratio < c.needs) {
      throw new Error(
        `${c.fg} on ${c.bg} is ${c.ratio.toFixed(2)}:1, under ${c.needs}:1`,
      )
    }
  }
}
