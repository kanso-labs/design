import leaf from '../../public/brand/logo/svg/kanso-labs-mark.svg?raw'

// The Kanso Labs leaf, the Brand section's own copy of kanso-labs/brand's
// logo/svg/kanso-labs-mark.svg, drawn inline in currentColor, so it takes the text colour around it in
// either scheme, as kansolabs.org draws it.
function inline(svg: string) {
  return svg
    .replace(/<title>[^<]*<\/title>\s*/, '')
    .replace(/ width="[^"]*" height="[^"]*"/, '')
    .replace(/ role="img"/, ' aria-hidden="true" focusable="false"')
    .replaceAll('fill="#1a1a1a"', 'fill="currentColor"')
}

export function Leaf() {
  return (
    <span
      aria-hidden="true"
      className="logo"
      dangerouslySetInnerHTML={{ __html: inline(leaf) }}
    />
  )
}

/**
 * A Material Symbols Rounded icon, by its name. Icons are always hidden from
 * assistive technology: the control or the text beside it carries the name.
 */
export function Icon({ name }: { name: string }) {
  return (
    <span aria-hidden="true" className="icon">
      {name}
    </span>
  )
}
