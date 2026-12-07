import { useCallback, useEffect, useRef } from 'react'

import bundle from '../../kanso/bundle.css?url'
import { useAppearance } from '../appearance'
import tokens from '../styles/generated/tokens.css?url'
import faces from '../styles/preview.css?url'

// A component as the design system draws it, on every Overview tab and on the
// index cards of the components the site has no live example of: the design
// system's own preview, its HTML, in a frame of its own, with the design
// system's bundle.css. The bundle reads Kanso's short names,
// `--paper`, `--space-lg` and the rest; `aliases` declares each of them as the
// kanso-ui token of the same role, so the frame draws from the tokens kanso-ui
// ships, in the reader's scheme, like the rest of the site.

/** The Kanso names the bundle reads, each pointing at its kanso-ui token. */
export function aliases(names: string[]) {
  const lines: string[] = []
  for (const name of names) {
    const color = /^kui-color-(.+)$/.exec(name)?.[1]
    const step = /^kui-(spacing|radius|sizing|shadow)-kanso-(.+)$/.exec(name)
    const state = /^kui-state-layer-opacity-kanso-(.+)$/.exec(name)?.[1]
    const face = /^kui-typography-font-family-(.+)$/.exec(name)?.[1]
    if (color) {
      lines.push(
        `--${color === 'kanso-surface' ? 'surface' : color}: var(--${name});`,
      )
    } else if (step) {
      const short = {
        radius: 'radius',
        shadow: 'shadow',
        sizing: 'size',
        spacing: 'space',
      }
      lines.push(
        `--${short[step[1] as keyof typeof short]}-${step[2]}: var(--${name});`,
      )
    } else if (state) {
      lines.push(`--state-${state}: var(--${name});`)
    } else if (face) {
      lines.push(`--font-${face}: var(--${name});`)
    }
  }
  return `:root {\n${lines.join('\n')}\n}`
}

export function Preview({
  body,
  height,
  title,
  variables,
}: {
  body: string
  height: number
  title: string
  /** The aliases, built from kanso-ui's tokens when the page was built. */
  variables: string
}) {
  const frame = useRef<HTMLIFrameElement>(null)
  // The frame draws in the reader's scheme and product, as the page does.
  const [{ product, scheme }] = useAppearance()

  // The frame takes its content's height, so nothing in it scrolls on its
  // own; the height the design system gives the preview holds until then.
  const fit = useCallback(() => {
    const document = frame.current?.contentDocument
    if (document?.body) {
      // The body's, not the document's: the document is never shorter than
      // the frame, so a frame measured by it could grow but never shrink.
      frame.current!.style.blockSize = `${Math.ceil(document.body.scrollHeight)}px`
    }
  }, [])

  useEffect(() => {
    const document = frame.current?.contentDocument
    if (!document?.body) return
    const observer = new ResizeObserver(fit)
    observer.observe(document.body)
    return () => observer.disconnect()
  })

  // A table that scrolls on its own is a region the keyboard can reach, so a
  // narrow window can still read all of it.
  const markup = body.replace(
    /class="k-table-wrap"/g,
    'class="k-table-wrap" tabindex="0" role="region" aria-label="Table"',
  )
  const html = `<!doctype html><html lang="en"${scheme === 'system' ? '' : ` data-scheme="${scheme}" style="color-scheme: ${scheme}"`}${product === 'violet' ? ' data-product="violet"' : ''}><head><meta charset="utf-8"><title>${title}</title><link rel="stylesheet" href="${tokens}"><link rel="stylesheet" href="${faces}"><link rel="stylesheet" href="${bundle}"><style>${variables}</style></head><body class="k-canvas">${markup}</body></html>`

  return (
    <iframe
      className="preview"
      onLoad={fit}
      ref={frame}
      srcDoc={html}
      style={{ blockSize: `${height}px` }}
      title={title}
    />
  )
}
