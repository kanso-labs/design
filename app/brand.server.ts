import { readFileSync } from 'node:fs'
import { join } from 'node:path'

import {
  checkContrast,
  contrastOf,
  type Group,
  type Palette,
} from '../brand/scripts/contrast.ts'

// The palette and its contrast pairs, read from public/brand/colors/
// palette.json at build time. The pairs are brand/scripts/contrast.ts', which
// `npm run brand:build` checks too: one list for both.

const palette = JSON.parse(
  readFileSync(
    join(process.cwd(), 'public', 'brand', 'colors', 'palette.json'),
    'utf8',
  ),
) as Palette

const colours = palette.color

// palette.json orders its keys by name, as every kanso-labs JSON file does;
// the page shows them by importance.
const order = {
  core: ['ink', 'paper', 'white', 'inkDark', 'night', 'black'],
  support: [
    'muted',
    'mutedDark',
    'outline',
    'outlineDark',
    'divider',
    'dividerDark',
    'container',
    'containerDark',
  ],
} as const

const names: Record<string, string> = {
  black: 'Black',
  container: 'Container',
  containerDark: 'Container, dark',
  divider: 'Divider',
  dividerDark: 'Divider, dark',
  ink: 'Ink',
  inkDark: 'Ink, dark',
  muted: 'Muted',
  mutedDark: 'Muted, dark',
  night: 'Night',
  outline: 'Outline',
  outlineDark: 'Outline, dark',
  paper: 'Paper',
  white: 'White',
}

export type Swatch = {
  description: string
  hex: string
  id: string
  name: string
  rgb: string
  tokens: { names: string[]; scheme: string }[]
}

function swatch(group: Group, id: string): Swatch {
  const token = group[id]!
  const n = parseInt(token.$value.slice(1), 16)
  return {
    description: token.$description,
    hex: token.$value,
    id,
    name: names[id] ?? id,
    rgb: `${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}`,
    tokens: Object.entries(token.$extensions?.['org.kansolabs.kui'] ?? {}).map(
      ([scheme, list]) => ({ names: list, scheme }),
    ),
  }
}

export const swatches = {
  core: order.core.map((id) => swatch(colours.core, id)),
  support: order.support.map((id) => swatch(colours.support, id)),
}

/** Every pairing the brand uses, with its ratio and what it needs. */
export const contrast = contrastOf(palette)

// The prerender fails on a pair below its threshold, so a palette change that
// breaks one cannot be published.
checkContrast(contrast)
