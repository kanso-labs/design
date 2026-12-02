import { IconButton, Link, Sheet, Stack, Text } from '@kanso-labs/kanso-ui'

import { catalogue, groups } from '../catalogue'
import {
  BRAND,
  GITHUB,
  HOME,
  href,
  PRIVACY,
  REPOSITORY,
  type Section,
  sections,
  STORYBOOK,
} from '../site'
import { AppearanceMenu } from './appearance'
import { Icon, Leaf } from './marks'
import { Search } from './search'

// The header, the footer and the navigation every page shares. Each takes
// the section the page belongs to, worked out once from the address by
// routes/site.tsx, and nothing else that depends on where it is drawn.

/** A section's pages in the groups its navigation lists them under. */
export function groupsOf(section: Section) {
  if (section.path !== 'components') {
    return [{ pages: section.pages, title: null }]
  }
  return groups.map((group) => ({
    pages: catalogue
      .filter((component) => component.group === group)
      .map((component) => ({
        path: `components/${component.slug}`,
        title: component.title,
      })),
    title: group,
  }))
}

/** The links of one section, as the side navigation and the menu draw them. */
export function SectionLinks({
  current,
  section,
}: {
  current: string | undefined
  section: Section
}) {
  return (
    <>
      {section.index ? (
        <ul className="side-nav__list">
          <li>
            <a
              aria-current={current === section.path ? 'page' : undefined}
              className="side-nav__link"
              href={href(section.path)}
            >
              {section.title === 'Components'
                ? 'All components'
                : `${section.title} overview`}
            </a>
          </li>
        </ul>
      ) : null}
      {groupsOf(section).map((group) => (
        <div className="side-nav__group" key={group.title ?? section.path}>
          {group.title ? (
            <Text
              block
              className="side-nav__heading"
              render={<h3 />}
              tone="muted"
              variant="labelMedium"
            >
              {group.title}
            </Text>
          ) : null}
          <ul className="side-nav__list">
            {group.pages.map((page) => (
              <li key={page.path}>
                <a
                  aria-current={current === page.path ? 'page' : undefined}
                  className="side-nav__link"
                  href={href(page.path)}
                >
                  {page.title}
                </a>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </>
  )
}

/** On a window too narrow for the sections, every page in a sheet. */
function Menu({
  current,
  section,
}: {
  current: string | undefined
  section: Section | undefined
}) {
  return (
    <div className="site-header__menu">
      <Sheet>
        <IconButton aria-label="Menu" variant="standard">
          <Icon name="menu" />
        </IconButton>
        <Sheet.Content>
          <Sheet.Header>
            <Sheet.Title>Menu</Sheet.Title>
            <IconButton aria-label="Close" slot="close" variant="standard">
              <Icon name="close" />
            </IconButton>
          </Sheet.Header>
          <Sheet.Body>
            <nav aria-label="Menu" className="menu">
              <ul className="side-nav__list">
                <li>
                  <a
                    aria-current={current === '' ? 'page' : undefined}
                    className="side-nav__link"
                    href="/"
                  >
                    Home
                  </a>
                </li>
                {sections.map((other) => (
                  <li key={other.path}>
                    <a
                      aria-current={
                        current === other.path
                          ? 'page'
                          : other === section
                            ? 'true'
                            : undefined
                      }
                      className="side-nav__link"
                      href={href(other.path)}
                    >
                      {other.title}
                    </a>
                  </li>
                ))}
              </ul>
              {section ? (
                <div className="menu__section">
                  <Text
                    block
                    className="side-nav__heading"
                    render={<h2 />}
                    variant="titleSmall"
                  >
                    {section.title}
                  </Text>
                  <SectionLinks current={current} section={section} />
                </div>
              ) : null}
            </nav>
          </Sheet.Body>
        </Sheet.Content>
      </Sheet>
    </div>
  )
}

export function SiteHeader({
  current,
  section,
}: {
  /** The page's path, or undefined where the page is not one of the site's. */
  current: string | undefined
  section: Section | undefined
}) {
  return (
    <header className="site-header">
      <div className="site-header__row">
        <Menu current={current} section={section} />
        <a
          aria-current={current === '' ? 'page' : undefined}
          className="site-header__home"
          href="/"
        >
          {/* The site's signature: the leaf, "Kanso" in words and "Design
              system by Kanso Labs" under it. The descriptor is part of it,
              since the leaf beside "Kanso" alone would read as the Kanso Labs
              logo with Labs taken off; phones may drop it, as "Kanso" stays
              in words. kanso-labs/brand's guidelines, under Names, set this
              out, and it is used nowhere else. */}
          <Leaf />
          <span className="site-header__signature">
            <span className="site-header__name">Kanso</span>
            <span className="site-header__descriptor">
              <span className="visually-hidden">, </span>
              Design system by Kanso Labs
            </span>
          </span>
          <span className="visually-hidden">, home</span>
        </a>
        <nav aria-label="Sections" className="site-nav">
          <ul className="site-nav__list">
            {sections.map((other) => (
              <li key={other.path}>
                <a
                  aria-current={
                    current === other.path
                      ? 'page'
                      : other === section
                        ? 'true'
                        : undefined
                  }
                  className="site-nav__link"
                  href={href(other.path)}
                >
                  {other.title}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="site-header__tools">
          <Search />
          <AppearanceMenu />
          {/* Left out on the narrowest phones, where it would push the row
              past the window; the footer links the repository too. */}
          <span className="site-header__github">
            <IconButton
              aria-label="Kanso on GitHub"
              href={REPOSITORY}
              variant="standard"
            >
              <GitHubMark />
            </IconButton>
          </span>
        </div>
      </div>
    </header>
  )
}

function GitHubMark() {
  return (
    <svg
      aria-hidden="true"
      fill="currentColor"
      height="24"
      viewBox="0 0 16 16"
      width="24"
    >
      <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8Z" />
    </svg>
  )
}

const FOOTER = [
  { href: HOME, label: 'Kanso Labs' },
  { href: BRAND, label: 'Brand' },
  { href: STORYBOOK, label: 'kanso-ui Storybook' },
  { href: REPOSITORY, label: 'This site on GitHub' },
  { href: GITHUB, label: 'GitHub' },
  { href: PRIVACY, label: 'Privacy' },
]

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-footer__row">
        <Stack align="center" direction="row" gap="lg">
          <Leaf />
          <Stack gap="xxs">
            <Text variant="titleMedium">Kanso</Text>
            <Text tone="muted" variant="bodyMedium">
              Design system by Kanso Labs
            </Text>
          </Stack>
        </Stack>
        <nav aria-label="Footer">
          <ul className="site-footer__links">
            {FOOTER.map((link) => (
              <li key={link.href}>
                <Text variant="labelLarge">
                  <Link href={link.href} tone="inherit" underline="always">
                    {link.label}
                  </Link>
                </Text>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <Text
        block
        className="site-footer__legal"
        tone="muted"
        variant="bodySmall"
      >
        © Kanso Labs. The site and the libraries are MIT licensed; the Kanso
        Labs brand is Kanso Labs&rsquo; own and is not.
      </Text>
    </footer>
  )
}
