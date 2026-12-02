import { Outlet, useLocation } from 'react-router'

import { AnalyticsBanner } from '../components/analytics'
import { SiteFooter, SiteHeader } from '../components/site'
import { pageOf, sectionOf } from '../site'

/** The page's path as the site map writes it, or undefined for any other. */
export function useCurrent() {
  const clean = useLocation()
    .pathname.replace(/^\/+|\/+$/g, '')
    .replace(/\.html$/, '')
  return clean === '' ||
    clean === 'privacy' ||
    pageOf(clean) ||
    sectionOf(clean)
    ? clean
    : undefined
}

// Every page shares the skip link, the analytics banner, the header and the
// footer, so each route renders only its <main>. The not-found page is served
// under any address, so nothing here may depend on an address the site does
// not know: there, `current` is undefined, as it was when /404 was
// prerendered, and the page hydrates the same everywhere.
export default function Site() {
  const current = useCurrent()

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      {/* Before the header, so the keyboard reaches it before the page; it
          is fixed to the foot of the viewport wherever it sits. */}
      <AnalyticsBanner />
      <SiteHeader
        current={current}
        section={current === undefined ? undefined : sectionOf(current)}
      />
      <Outlet />
      <SiteFooter />
    </>
  )
}
