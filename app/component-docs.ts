import type { Declarations } from './tokens.ts'

// Splits the design system's component pages into the tabs the site shows,
// and reads each component's measurements out of the design's bundle.css.
// Nothing here touches the file system or the network, so the tests can hand
// it any text.

/** A Markdown page's sections by their `##` heading, and what precedes them. */
export function sections(markdown: string) {
  const body = markdown.replace(/^# .*\n/, '')
  const parts = body.split(/^## /m)
  const found: Record<string, string> = {}
  for (const part of parts.slice(1)) {
    const newline = part.indexOf('\n')
    found[part.slice(0, newline).trim()] = part.slice(newline + 1).trim()
  }
  return { intro: parts[0]!.trim(), sections: found }
}

/**
 * The Do and Don't lines of a page's "Do and don't" section, each without
 * its first word, which the page draws as the heading of its column.
 */
export function doAndDont(markdown: string | undefined) {
  const items = (markdown ?? '')
    .split('\n')
    .filter((line) => line.startsWith('- '))
  const strip = (line: string, word: string) => {
    const text = line.slice(2 + word.length).trim()
    return text.charAt(0).toUpperCase() + text.slice(1)
  }
  return {
    do: items
      .filter((line) => line.startsWith('- Do '))
      .map((line) => strip(line, 'Do')),
    dont: items
      .filter((line) => /^- Don['’]t /.test(line))
      .map((line) => strip(line, "Don't")),
  }
}

/**
 * The kanso-ui custom property a name of the design system's stands for:
 * `space-lg` is `--kui-spacing-kanso-lg`, `accent` is `--kui-color-accent`.
 * Undefined where kanso-ui declares no such property.
 */
export function kuiOf(name: string, declared: Declarations) {
  const rules: [RegExp, (match: RegExpExecArray) => string][] = [
    [/^space-(.+)$/, (m) => `kui-spacing-kanso-${m[1]}`],
    [/^radius-(.+)$/, (m) => `kui-radius-kanso-${m[1]}`],
    [/^size-(.+)$/, (m) => `kui-sizing-kanso-${m[1]}`],
    [/^shadow-(.+)$/, (m) => `kui-shadow-kanso-${m[1]}`],
    [/^state-(.+)$/, (m) => `kui-state-layer-opacity-kanso-${m[1]}`],
    [/^font-(.+)$/, (m) => `kui-typography-font-family-${m[1]}`],
    [/^t-(.+)$/, (m) => `kui-typography-t-${m[1]}-size`],
    [/^surface$/, () => 'kui-color-kanso-surface'],
    [/^(.+)$/, (m) => `kui-color-${m[1]}`],
  ]
  for (const [pattern, name_] of rules) {
    const match = pattern.exec(name)
    if (match) {
      const property = name_(match)
      return property in declared ? property : undefined
    }
  }
  return undefined
}

/** Every rule in a stylesheet: its selectors and its declarations. */
export function rules(css: string) {
  const found: { declarations: [string, string][]; selectors: string[] }[] = []
  const clean = css.replace(/\/\*[\s\S]*?\*\//g, '')
  for (const match of clean.matchAll(/([^{}]+)\{([^{}]*)\}/g)) {
    const selectors = match[1]!
      .replace(/@media[^{]*$/, '')
      .split(',')
      .map((selector) => selector.trim())
      .filter(Boolean)
    const declarations = match[2]!
      .split(';')
      .map((line) => line.trim())
      .filter((line) => line.includes(':'))
      .map((line) => {
        const at = line.indexOf(':')
        return [line.slice(0, at).trim(), line.slice(at + 1).trim()] as [
          string,
          string,
        ]
      })
    found.push({ declarations, selectors })
  }
  return found
}

/** The properties that give a component its measurements. */
const GEOMETRY =
  /^(block-size|min-block-size|max-block-size|height|min-height|inline-size|min-inline-size|max-inline-size|width|min-width|max-width|padding.*|gap|row-gap|column-gap|border-radius|border-width|border|outline|outline-offset|font|font-size|font-weight|line-height|letter-spacing|font-family|box-shadow)$/

export type Measurement = {
  /** The class, `k-btn` or one of its modifiers, `k-btn--sm`. */
  selector: string
  values: { property: string; value: string }[]
}

/**
 * The measurements of a component's class and its modifiers, from the design's
 * bundle.css, with every `var(--space-lg)` written as the design's name and
 * the value kanso-ui gives it: `16px (space-lg)`.
 */
export function measurements(
  css: string,
  base: string,
  declared: Declarations,
): Measurement[] {
  const own = new RegExp(`^\\.${base}(--[a-z0-9-]+)?$`)
  const byClass = new Map<string, Map<string, string>>()
  for (const rule of rules(css)) {
    for (const selector of rule.selectors) {
      if (!own.test(selector)) continue
      const values = byClass.get(selector) ?? new Map<string, string>()
      for (const [property, value] of rule.declarations) {
        if (GEOMETRY.test(property))
          values.set(property, describe(value, declared))
      }
      byClass.set(selector, values)
    }
  }
  return [...byClass.entries()]
    .filter(([, values]) => values.size)
    .map(([selector, values]) => ({
      selector: selector.slice(1),
      values: [...values.entries()].map(([property, value]) => ({
        property,
        value,
      })),
    }))
}

function describe(value: string, declared: Declarations) {
  return value.replace(/var\(--([a-z0-9-]+)\)/g, (whole, name: string) => {
    const property = kuiOf(name, declared)
    const resolved = property ? declared[property] : undefined
    return resolved && resolved.length < 24 && !resolved.includes('var(')
      ? `${resolved} (${name})`
      : name
  })
}

/** The first `k-` class a page's "In code" section names: its base class. */
export function baseClass(inCode: string | undefined) {
  return /`(k-[a-z0-9]+(?:-[a-z0-9]+)*)`/.exec(inCode ?? '')?.[1]
}

/** A Kanso UI example, as an app writes it, from the npm package. */
export function asImport(code: string, from: string) {
  return code.replace(
    /const \{([^}]*)\} = window\.KansoLabsKansoUi/g,
    (_, names: string) =>
      `import {${names
        .split(',')
        .map((name) => name.trim())
        .filter(Boolean)
        .sort()
        .map((name) => ` ${name}`)
        .join(',')} } from '${from}'`,
  )
}
