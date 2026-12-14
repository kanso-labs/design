import {
  isRouteErrorResponse,
  Links,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
} from 'react-router'

import '@kanso-labs/kanso-ui/styles.css'
// kanso-ui's tokens, rewritten by the build to follow the reader's choice of
// scheme and product: see app/schemes.ts.
import './styles/generated/tokens.css'
import './styles/theme.css'
import './styles/layout.css'

import { Button, I18nProvider, Stack, Text } from '@kanso-labs/kanso-ui'

import { SCRIPT } from './appearance'
import { MEASUREMENT_ID } from './components/analytics'
import { pageMeta } from './meta'
import { PRIVACY } from './site'
import type { Route } from './+types/root'

export const links: Route.LinksFunction = () => [
  { href: '/favicon.ico', rel: 'icon', sizes: '48x48' },
  { href: '/favicon.svg', rel: 'icon', type: 'image/svg+xml' },
  { href: '/apple-touch-icon.png', rel: 'apple-touch-icon' },
  { href: '/site.webmanifest', rel: 'manifest' },
]

export const meta: Route.MetaFunction = () =>
  pageMeta({
    description:
      "Kanso is Kanso Labs' design system: ink on paper, one colour per product, and nothing on a screen that does not carry meaning.",
    path: '',
  })

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    // The script in <head> sets the reader's scheme and product on <html>
    // before React hydrates it, so its attributes differ from the
    // prerendered page's by design.
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta charSet="utf-8" />
        <script dangerouslySetInnerHTML={{ __html: SCRIPT }} />
        <meta content="width=device-width, initial-scale=1" name="viewport" />
        {/* The page's paper in each scheme, so the browser's own chrome meets
            it with no seam. */}
        <meta
          content="#fafafa"
          media="(prefers-color-scheme: light)"
          name="theme-color"
        />
        <meta
          content="#121212"
          media="(prefers-color-scheme: dark)"
          name="theme-color"
        />
        <Meta />
        <Links />
        {/* Google Analytics behind Consent Mode. analytics.js is the one
            file every Kanso Labs site that loads gtag.js loads from
            kansolabs.org; it loads gtag.js only once the visitor may be
            counted. The banner is this site's own, drawn by
            components/analytics in kanso-ui, as kansolabs.org draws it. If
            the file fails to load, nothing is counted and nothing else
            breaks. */}
        <script
          async
          data-banner="none"
          data-measurement-id={MEASUREMENT_ID}
          data-privacy-url={PRIVACY}
          src="https://kansolabs.org/analytics.js"
        />
      </head>
      <body>
        {/* The site is in English, which kanso-ui builds in, so pinning it
            keeps a reader whose browser asks for another language from
            waiting on that language's words after hydration. */}
        <I18nProvider locale="en-US">{children}</I18nProvider>
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  )
}

export default function App() {
  return <Outlet />
}

export function ErrorBoundary({ error }: Route.ErrorBoundaryProps) {
  let message = 'Something went wrong'
  let details = 'This page could not be drawn.'

  if (isRouteErrorResponse(error)) {
    message = error.status === 404 ? 'Not found' : 'Error'
    details =
      error.status === 404
        ? 'There is no page at this address.'
        : error.statusText || details
  } else if (import.meta.env.DEV && error instanceof Error) {
    details = error.message
  }

  return (
    <main className="error-page" id="main">
      <Stack align="start" gap="lg">
        <Text render={<h1 />} variant="headlineLarge">
          {message}
        </Text>
        <Text block tone="muted" variant="bodyLarge">
          {details}
        </Text>
        <Button href="/" variant="outlined">
          Go to the home page
        </Button>
      </Stack>
    </main>
  )
}
