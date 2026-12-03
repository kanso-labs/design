import type { Declarations, ProductColours } from './tokens.ts'

import { parse } from './tokens.ts'

// kanso-ui's tokens.css, rewritten so a reader's choice can pin it.
//
// The site has a theme switch, light, dark or the system's, and a product
// switch, the base or the sample product colour. kanso-ui's own tokens.css
// cannot follow either: it declares every colour on :root under
// `prefers-color-scheme`, and those declarations win over the library's
// scheme pin. Yet the site's own CSS
// needs the `--kui-*` names declared, which the library's compiled styles
// keep to themselves.
//
// So the build writes the same tokens in a form that follows a pin. A colour
// that differs between the schemes becomes `light-dark()`, which follows the
// `color-scheme` the pin sets; anything else that differs, a shadow, takes
// its dark value under `data-scheme="dark"`, or under the system's dark
// unless the reader chose light. The values are tokens.css's own, so the
// components, which read these names before their built-in defaults, draw
// exactly what they would.
//
// tokens.css holds no product. The sample's colours, a ProductTheme's
// `changes`, apply under `data-product` on <html>, written as
// `productThemeStyle` writes them: one `light-dark()` for a colour each scheme
// gives its own value, so they follow the scheme pin as the base's do.

const colour = /^(#[0-9a-f]{3,8}|rgba?\([^()]*\)|transparent)$/i

type Split = { both: string[]; dark: string[] }

function split(light: Declarations, dark: Declarations): Split {
  const both: string[] = []
  const after: string[] = []
  for (const [name, value] of Object.entries(light)) {
    const other = dark[name] ?? value
    if (other === value) {
      both.push(`  --${name}: ${value};`)
    } else if (colour.test(value) && colour.test(other)) {
      both.push(`  --${name}: light-dark(${value}, ${other});`)
    } else {
      both.push(`  --${name}: ${value};`)
      after.push(`  --${name}: ${other};`)
    }
  }
  return { both, dark: after }
}

function block(selector: string, lines: string[]) {
  return lines.length ? `${selector} {\n${lines.join('\n')}\n}\n` : ''
}

/**
 * Declarations that hold under the dark scheme: when the reader picked dark,
 * and when the system is dark and the reader did not pick light. `scope` is
 * appended to `:root`'s attribute selectors, `inner` follows as a descendant.
 */
function dark(lines: string[], scope = '', inner = '') {
  if (!lines.length) return ''
  const chosen = `:root[data-scheme='dark']${scope}${inner}`
  const system = `:root:not([data-scheme='light'])${scope}${inner}`
  return `${block(chosen, lines)}@media (prefers-color-scheme: dark) {\n${block(system, lines)}}\n`
}

export function schemes(
  css: string,
  product: { colours: ProductColours; name: string },
) {
  const sheet = parse(css)
  const base = split(sheet.root.light, sheet.root.dark)
  const colours = split(product.colours.light, product.colours.dark)
  const on = `[data-product='${product.name}']`
  return [
    '/* Written by the build from @kanso-labs/kanso-ui/tokens.css: see app/schemes.ts. */',
    block(':root', base.both),
    dark(base.dark),
    block(`:root${on}`, colours.both),
    dark(colours.dark, on),
  ].join('\n')
}
