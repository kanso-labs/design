import {
  type RouteConfig,
  index,
  layout,
  route,
} from '@react-router/dev/routes'

import { sections } from './site'

// Every page is one of a handful of modules, each reading which page it is
// from the path. The paths come from app/site.ts, so a page added there is
// routed, prerendered and listed in the navigation at once.
const routed = sections.flatMap((section) => [
  ...(section.index
    ? [
        route(
          section.path,
          section.path === 'components'
            ? 'routes/components.tsx'
            : section.path === 'tokens'
              ? 'routes/tokens-browser.tsx'
              : section.path === 'brand'
                ? 'routes/brand.tsx'
                : 'routes/section.tsx',
          { id: `section-${section.path}` },
        ),
      ]
    : []),
  ...section.pages
    .filter((page) => page.file)
    .map((page) =>
      route(page.path, 'routes/guide.tsx', { id: `guide-${page.path}` }),
    ),
])

export default [
  layout('routes/site.tsx', [
    index('routes/home.tsx'),
    ...routed,
    route('tokens/:family', 'routes/tokens.tsx'),
    route('components/:slug/:tab?', 'routes/component.tsx'),
    route('resources/:library', 'routes/library.tsx'),
    route('brand/:page', 'routes/brand.tsx', { id: 'brand-page' }),
    route('privacy', 'routes/privacy.tsx'),
    // Every other path. Prerendered at /404 and published as 404.html, which
    // GitHub Pages serves for any path it has no file for.
    route('*', 'routes/not-found.tsx'),
  ]),
] satisfies RouteConfig
