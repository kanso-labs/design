// Reads a component's props out of a library's published declarations, its
// `dist/components/<name>/index.d.ts`, so the Code tab's tables list what the
// installed version accepts, in the words of its own documentation comments.
//
// TypeScript 7 publishes no compiler API, and both libraries emit their
// declarations in one plain shape: `type XProps = A & B & { ... }`, each
// member after its `/** ... */` comment, with `@default` where it has one.
// This reads that shape and no other. Nothing here touches the file system or
// the network, so the tests can hand it any text.

export type Prop = {
  default: string | null
  description: string
  name: string
  required: boolean
  type: string
}

export type Props = {
  /** The types it takes props from beyond its own, such as React Aria's. */
  extends: string[]
  props: Prop[]
}

/** The text from `start` to the `;` that ends it, outside any bracket. */
function statement(text: string, start: number) {
  let depth = 0
  for (let index = start; index < text.length; index++) {
    const char = text[index]!
    if ('{(<['.includes(char)) depth++
    else if ('})>]'.includes(char)) {
      // `=>` is no bracket.
      if (char === '>' && text[index - 1] === '=') continue
      depth--
    } else if (char === ';' && depth === 0) return text.slice(start, index)
    else if (char === '/' && text[index + 1] === '*') {
      index = text.indexOf('*/', index) + 1
    }
  }
  return text.slice(start)
}

/** A type alias or interface declared in the file, by name. */
function declaration(text: string, name: string) {
  const alias = new RegExp(
    `(?:^|\\n)(?:export )?type ${name}(?:<[^\\n]*?>)? = `,
  ).exec(text)
  if (alias) {
    return statement(text, alias.index + alias[0].length)
  }
  const face = new RegExp(
    `(?:^|\\n)(?:export )?interface ${name}\\b([^{]*)\\{`,
  ).exec(text)
  if (face) {
    const open = face.index + face[0].length - 1
    let depth = 0
    for (let index = open; index < text.length; index++) {
      if (text[index] === '{') depth++
      if (text[index] === '}' && --depth === 0) {
        const heritage = face[1]!.replace(/^\s*extends\s*/, '').trim()
        return `${heritage ? `${heritage} & ` : ''}${text.slice(open, index + 1)}`
      }
    }
  }
  return null
}

/** The members of an object type's body, each with its comment. */
function members(body: string): Prop[] {
  const found: Prop[] = []
  let depth = 0
  let start = 0
  const parts: string[] = []
  for (let index = 0; index < body.length; index++) {
    const char = body[index]!
    if (char === '/' && body[index + 1] === '*') {
      index = body.indexOf('*/', index) + 1
      continue
    }
    if ('{(<['.includes(char)) depth++
    else if (
      '})>]'.includes(char) &&
      !(char === '>' && body[index - 1] === '=')
    )
      depth--
    else if (char === ';' && depth === 0) {
      parts.push(body.slice(start, index))
      start = index + 1
    }
  }
  for (const part of parts) {
    const comment = /\/\*\*([\s\S]*?)\*\//.exec(part)?.[1] ?? ''
    const code = part.replace(/\/\*\*[\s\S]*?\*\//g, '').trim()
    const member =
      /^(?:readonly\s+)?(['"]?[\w-]+['"]?)(\?)?\s*:\s*([\s\S]+)$/.exec(code)
    if (!member) continue
    const lines = comment
      .split('\n')
      .map((line) => line.replace(/^\s*\*\s?/, '').trimEnd())
    const tag = lines.findIndex((line) => line.startsWith('@'))
    const prose = (tag === -1 ? lines : lines.slice(0, tag)).join('\n')
    const fallback = lines.find((line) => line.startsWith('@default'))
    found.push({
      default: fallback
        ? fallback.replace('@default', '').trim() || null
        : null,
      description: prose.replace(/\s*\n\s*/g, ' ').trim(),
      name: member[1]!.replace(/['"]/g, ''),
      required: !member[2],
      type: member[3]!.replace(/\s+/g, ' ').trim(),
    })
  }
  return found
}

/** Splits an intersection or union at its top level. */
function operands(type: string) {
  const parts: string[] = []
  let depth = 0
  let start = 0
  for (let index = 0; index < type.length; index++) {
    const char = type[index]!
    if (char === '/' && type[index + 1] === '*') {
      index = type.indexOf('*/', index) + 1
      continue
    }
    if ('{(<['.includes(char)) depth++
    else if (
      '})>]'.includes(char) &&
      !(char === '>' && type[index - 1] === '=')
    )
      depth--
    else if ((char === '&' || char === '|') && depth === 0) {
      parts.push(type.slice(start, index))
      start = index + 1
    }
  }
  parts.push(type.slice(start))
  return parts.map((part) => part.trim()).filter(Boolean)
}

/** A short alias declared in the same file, spelled out: `ButtonSize`. */
function spell(type: string, text: string) {
  if (!/^[A-Z]\w*$/.test(type)) return type
  const body = declaration(text, type)
  return body && !body.includes('{') && body.length < 160
    ? body.replace(/\s+/g, ' ').trim()
    : type
}

export function propsOf(text: string, component: string): Props | null {
  const seen = new Set<string>()
  const props = new Map<string, Prop>()
  const inherited: string[] = []

  function walk(type: string) {
    for (let operand of operands(type)) {
      if (operand.startsWith('(') && operand.endsWith(')')) {
        walk(operand.slice(1, -1))
        continue
      }
      if (operand.startsWith('{')) {
        for (const prop of members(operand.slice(1, -1))) {
          // A prop the type names in more than one form keeps its first
          // comment, which is the general one.
          if (!props.has(prop.name)) {
            props.set(prop.name, { ...prop, type: spell(prop.type, text) })
          }
        }
      } else {
        const name = /^[A-Za-z_]\w*/.exec(operand)?.[0]
        if (!name || seen.has(name)) continue
        seen.add(name)
        const body = declaration(text, name)
        if (body && body.includes('{')) walk(body)
        else if (name !== 'RefAttributes') inherited.push(operand)
      }
    }
  }

  const own = declaration(text, `${component}Props`)
  if (!own) return null
  walk(own)
  return {
    extends: inherited,
    props: [...props.values()].sort((a, b) => a.name.localeCompare(b.name)),
  }
}
