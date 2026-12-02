import horizontal from '../../public/brand/logo/svg/kanso-labs-horizontal.svg?raw'
import mark from '../../public/brand/logo/svg/kanso-labs-mark.svg?raw'
import stacked from '../../public/brand/logo/svg/kanso-labs-stacked.svg?raw'

// The logo drawn inline from its SVG master, in currentColor, so it takes the
// text colour of wherever it sits: ink on paper, light on night, in either
// scheme. The downloads are the files themselves; this is only the page's own
// use of them. As kanso-labs/brand's app/components/logo.tsx draws it.
const masters = { horizontal, mark, stacked }

export function inline(svg: string) {
  return svg
    .replace(/<title>[^<]*<\/title>\s*/, '')
    .replace(/ width="[^"]*" height="[^"]*"/, '')
    .replace(/ role="img"/, ' aria-hidden="true" focusable="false"')
    .replaceAll('fill="#1a1a1a"', 'fill="currentColor"')
}

export function Logo({
  className,
  form,
  label = 'Kanso Labs',
}: {
  className?: string
  form: keyof typeof masters
  label?: string
}) {
  return (
    <span
      aria-hidden={label ? undefined : true}
      aria-label={label || undefined}
      className={`brand-logo brand-logo--${form}${className ? ` ${className}` : ''}`}
      dangerouslySetInnerHTML={{ __html: inline(masters[form]) }}
      role={label ? 'img' : undefined}
    />
  )
}
