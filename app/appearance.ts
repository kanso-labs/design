import { colorScheme } from '@kanso-labs/kanso-ui'
import { useCallback, useEffect, useState } from 'react'

// The reader's choice of scheme and product: light, dark or the system's, and
// the base's ink or the sample product colour, violet. It lives on <html>,
// where every component and every overlay portalled to the body sits inside
// it: `data-scheme` and `data-product` for the site's tokens (see schemes.ts),
// which carry the sample's colours as `productThemeStyle` writes them, and
// kanso-ui's own `colorScheme` classes for the library. It is kept in
// localStorage, and set before the page paints by `SCRIPT`, so a prerendered
// page never flashes the wrong scheme.
//
// The product switch once offered a real product's colour, under another
// name. Any product but the base still asks for a product colour, so a choice
// stored under that name reads as the sample.

export type Scheme = 'dark' | 'light' | 'system'
export type Product = 'base' | 'violet'
export type Appearance = { product: Product; scheme: Scheme }

const KEY = 'kanso-appearance'
const EVENT = 'kanso-appearance'

const classes = {
  dark: colorScheme.dark.split(' '),
  light: colorScheme.light.split(' '),
}

/** Puts a choice on <html>. The same steps as SCRIPT, for a choice made now. */
export function apply({ product, scheme }: Appearance) {
  const root = document.documentElement
  root.classList.remove(...classes.dark, ...classes.light)
  if (scheme === 'system') delete root.dataset.scheme
  else {
    root.dataset.scheme = scheme
    root.classList.add(...classes[scheme])
  }
  if (product === 'violet') root.dataset.product = 'violet'
  else delete root.dataset.product
}

/** Runs in <head> before anything paints. Kept to what has no dependency. */
export const SCRIPT = `try{var a=JSON.parse(localStorage.getItem(${JSON.stringify(KEY)})||'{}'),r=document.documentElement,c=${JSON.stringify(classes)};if(a.scheme==='light'||a.scheme==='dark'){r.dataset.scheme=a.scheme;r.classList.add.apply(r.classList,c[a.scheme])}if(a.product&&a.product!=='base'){r.dataset.product='violet'}}catch(e){}`

function read(): Appearance {
  const root = document.documentElement
  return {
    product: root.dataset.product === 'violet' ? 'violet' : 'base',
    scheme:
      root.dataset.scheme === 'dark' || root.dataset.scheme === 'light'
        ? root.dataset.scheme
        : 'system',
  }
}

/**
 * The current choice, and a way to change it. Before hydration it is the
 * default, as the prerendered page was drawn, then the reader's.
 */
export function useAppearance() {
  const [appearance, set] = useState<Appearance>({
    product: 'base',
    scheme: 'system',
  })

  useEffect(() => {
    set(read())
    const update = () => set(read())
    window.addEventListener(EVENT, update)
    return () => window.removeEventListener(EVENT, update)
  }, [])

  const change = useCallback((next: Partial<Appearance>) => {
    const value = { ...read(), ...next }
    apply(value)
    try {
      localStorage.setItem(KEY, JSON.stringify(value))
    } catch {
      // A browser that keeps nothing still applies the choice for the visit.
    }
    window.dispatchEvent(new Event(EVENT))
  }, [])

  return [appearance, change] as const
}
