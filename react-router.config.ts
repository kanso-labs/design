import type { Config } from '@react-router/dev/config'

import { catalogue } from './app/catalogue'
import { TABS } from './app/tabs'
import { pages, sections } from './app/site'

export default {
  // GitHub Pages serves files and runs nothing, so every page is rendered to
  // HTML at build time, as kansolabs.org is. Visitors and crawlers get the
  // whole page before any script loads, and the script only hydrates it. /404
  // is the not-found page, which the build publishes as 404.html.
  prerender: [
    '/',
    '/404',
    '/privacy',
    ...sections.filter((section) => section.index).map((s) => `/${s.path}`),
    ...pages.map((page) => `/${page.path}`),
    // A component's first tab is its own path; each other tab is a page too.
    ...catalogue.flatMap((component) =>
      TABS.slice(1).map((tab) => `/components/${component.slug}/${tab.path}`),
    ),
  ],
  ssr: false,
} satisfies Config
