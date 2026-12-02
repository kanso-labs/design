import { Dialog, IconButton, SearchField, Text } from '@kanso-labs/kanso-ui'
import { useEffect, useMemo, useRef, useState } from 'react'

import { href, sections } from '../site'
import { Icon } from './marks'

// Search across every page. The page titles are matched here, at once; the
// text of the pages comes from Pagefind's index, which `npm run build` writes
// to /pagefind after prerendering, and which loads only when the dialog first
// opens. Without it, under `npm run dev`, the titles are all there is.

type Hit = { excerpt?: string; section?: string; title: string; url: string }

type Pagefind = {
  debouncedSearch: (query: string) => Promise<{
    results: {
      data: () => Promise<{
        excerpt: string
        meta: { title?: string }
        url: string
      }>
    }[]
  } | null>
  init: () => Promise<void>
}

const titles: Hit[] = sections.flatMap((section) => [
  ...(section.index
    ? [{ section: 'Section', title: section.title, url: href(section.path) }]
    : []),
  ...section.pages.map((page) => ({
    section: section.title,
    title: page.title,
    url: href(page.path),
  })),
])

let loading: Promise<Pagefind | null> | undefined

function pagefind() {
  const url = '/pagefind/pagefind.js'
  loading ??= import(/* @vite-ignore */ url)
    .then(async (module: Pagefind) => {
      await module.init()
      return module
    })
    .catch(() => null)
  return loading
}

/** `/foundations/colour/` as the site writes it: `/foundations/colour`. */
const clean = (url: string) =>
  url.replace(/\/index\.html$|\.html$/, '').replace(/(.)\/$/, '$1')

export function Search() {
  const [query, setQuery] = useState('')
  const [text, setText] = useState<Hit[]>([])
  const [ready, setReady] = useState<boolean | null>(null)
  const latest = useRef('')

  const matches = useMemo(() => {
    const words = query.toLowerCase().split(/\s+/).filter(Boolean)
    if (!words.length) return []
    return titles
      .filter((hit) =>
        words.every((word) =>
          `${hit.title} ${hit.section}`.toLowerCase().includes(word),
        ),
      )
      .slice(0, 8)
  }, [query])

  useEffect(() => {
    latest.current = query
    if (!query.trim()) {
      setText([])
      return
    }
    void pagefind().then(async (index) => {
      setReady(Boolean(index))
      const found = await index?.debouncedSearch(query)
      if (!found || latest.current !== query) return
      const data = await Promise.all(
        found.results.slice(0, 8).map((result) => result.data()),
      )
      setText(
        data
          .map((item) => ({
            excerpt: item.excerpt,
            title: item.meta.title ?? item.url,
            url: clean(item.url),
          }))
          .filter((item) => !matches.some((match) => match.url === item.url)),
      )
    })
  }, [query, matches])

  const empty = query.trim() && !matches.length && !text.length

  return (
    <Dialog>
      <IconButton aria-label="Search" variant="standard">
        <Icon name="search" />
      </IconButton>
      <Dialog.Content className="search">
        <Dialog.Header>
          <Dialog.Title>Search</Dialog.Title>
          <IconButton aria-label="Close" slot="close" variant="standard">
            <Icon name="close" />
          </IconButton>
        </Dialog.Header>
        <Dialog.Body>
          <SearchField
            autoFocus
            label="Search the design system"
            onChange={setQuery}
            placeholder="Pages, components, tokens"
            value={query}
          />
          {/* Announced as the results change, so a screen reader hears the
              count without leaving the field. */}
          <Text
            aria-live="polite"
            block
            className="search__status"
            tone="muted"
            variant="bodySmall"
          >
            {query.trim()
              ? empty
                ? 'Nothing matches. Try fewer words.'
                : `${matches.length + text.length} results`
              : ''}
          </Text>
          {matches.length ? (
            <section aria-labelledby="search-pages">
              <Text
                block
                id="search-pages"
                render={<h3 />}
                tone="muted"
                variant="labelLarge"
              >
                Pages
              </Text>
              <ul className="search__list">
                {matches.map((hit) => (
                  <li key={hit.url}>
                    <a className="search__hit" href={hit.url}>
                      <span className="search__title">{hit.title}</span>
                      <span className="search__meta">{hit.section}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          ) : null}
          {text.length ? (
            <section aria-labelledby="search-text">
              <Text
                block
                id="search-text"
                render={<h3 />}
                tone="muted"
                variant="labelLarge"
              >
                In the text
              </Text>
              <ul className="search__list">
                {text.map((hit) => (
                  <li key={hit.url}>
                    <a className="search__hit" href={hit.url}>
                      <span className="search__title">{hit.title}</span>
                      {/* Pagefind's excerpt of this site's own page, with the
                          matched words in <mark>. */}
                      <span
                        className="search__meta"
                        dangerouslySetInnerHTML={{ __html: hit.excerpt ?? '' }}
                      />
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          ) : null}
          {ready === false && query.trim() ? (
            <Text block tone="muted" variant="bodySmall">
              The full-text index is written by the build, so only titles are
              searched here.
            </Text>
          ) : null}
        </Dialog.Body>
      </Dialog.Content>
    </Dialog>
  )
}
