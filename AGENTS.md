# AGENTS.md

Guidance for coding agents working in this repository.

## What this is

The documentation site of Kanso, the design system by Kanso Labs, at
[design.kansolabs.org](https://design.kansolabs.org/): its principles,
foundations, tokens, components and patterns, and the libraries that carry it
into code, in the manner of Material Design's, Spectrum's and Fluent's sites.
Its Brand section, at `/brand`, is the Kanso Labs brand, the company's mark and
the rules for it, which was brand.kansolabs.org until 2026-12.

It is a [React Router](https://reactrouter.com/) app with no server. Every page,
the not-found page among them, is prerendered to HTML at build time, and the
script only hydrates it. Its components are
[kanso-ui](https://github.com/kanso-labs/kanso-ui)'s, which ship Kanso's tokens
as their base, so the site is drawn in the system it documents.

| Path                            | What it is                                                                     |
| ------------------------------- | ------------------------------------------------------------------------------ |
| `app/site.ts`                   | The site map: every section and page, in navigation order                      |
| `app/catalogue.ts`              | The components, their groups and the kanso-ui component each maps to           |
| `app/routes.ts`                 | The routes, generated from the site map                                        |
| `app/routes/home.tsx`           | The landing page                                                               |
| `app/routes/guide.tsx`          | A guide page from `content/guide`, with its Foundations demo                   |
| `app/routes/component.tsx`      | A component's five tabs: Overview, Usage, Specs, Accessibility and Code        |
| `app/routes/components.tsx`     | The components index, a card per component with its thumbnail                  |
| `app/routes/tokens-browser.tsx` | Every token, to search, filter and copy                                        |
| `app/routes/tokens.tsx`         | A token family's page                                                          |
| `app/routes/library.tsx`        | The pages on kanso-ui, react-native-kanso-ui and kanso-ui-core                 |
| `app/routes/brand.tsx`          | The Brand section: its overview and a page for each part of the brand          |
| `app/brand.ts`                  | What the Brand pages show, from `brand/scripts/assets.ts`                      |
| `brand/`                        | The brand's drawings and the scripts that build its files into `public/brand/` |
| `app/brand.server.ts`           | The brand's palette and contrast pairs, read from its `palette.json`           |
| `public/brand/`                 | The brand's files, served at `/brand/<their path>`                             |
| `app/foundations.tsx`           | The Foundations pages' live demos                                              |
| `app/examples/`                 | The live kanso-ui example of each component                                    |
| `app/tokens.ts`                 | Reads kanso-ui's `tokens.css`; contrast as WCAG 2 measures it                  |
| `app/schemes.ts`                | Rewrites those tokens so the theme switch can pin them                         |
| `app/appearance.ts`             | The reader's scheme and product, on `<html>` and in localStorage               |
| `app/declarations.ts`           | Reads a component's props out of a library's `.d.ts`                           |
| `app/component-docs.ts`         | Splits a component's page into tabs; its measurements from `kanso/bundle.css`  |
| `content/`                      | The design system's words, copied from its sources (see below)                 |
| `kanso/bundle.css`              | The Kanso artifact's `k-` classes, which draw the design previews              |
| `scripts/site.ts`               | After the build: `<path>.html` copies, `sitemap.xml` and `robots.txt`          |
| `tests/pages.spec.ts`           | Every page at 400px and 1280px, light and dark, with axe                       |

## Commands

Install with the Node version in `.tool-versions`. If `node --version` disagrees
with it, prefix the command:

```shell
mise exec node@"$(awk '/^nodejs/{print $2}' .tool-versions)" -- npm install
```

| Task        | Command              | Notes                                                                  |
| ----------- | -------------------- | ---------------------------------------------------------------------- |
| Dev server  | `npm run dev`        | http://localhost:5173; search has titles only, without Pagefind        |
| Build       | `npm run build`      | Prerenders every page, writes the search index, then `scripts/site.ts` |
| Preview     | `npm run preview`    | Serves `build/client`, as Pages will                                   |
| Unit tests  | `npm test`           | `node --test`, which runs the `.ts` files as they are                  |
| Page checks | `npm run test:pages` | Playwright and axe over the built site; build first                    |
| Typecheck   | `npm run typecheck`  | Generates React Router's route types, then runs `tsc`                  |
| Format      | `npm run format`     | oxfmt; `npm run format:check` is the check                             |
| Lint        | `npm run lint`       | The formatting check and the typecheck, which is what CI runs          |

## Conventions

### Shared with the other kanso-labs repositories

The canonical text is
[`CONVENTIONS.md`](https://github.com/kanso-labs/.github/blob/main/CONVENTIONS.md)
in `kanso-labs/.github`; this is a copy, kept in step by hand. Change that file
first, then every copy.

- **Keys in JSON and YAML are ordered by name.** Files whose order carries
  meaning are exempt: workflows, where step order is execution order;
  changelogs, which are chronological; and `package.json`, where the npm
  ecosystem expects `name` and `version` first.
- **A workflow's filename is the kebab-case of its `name:` field.** Reusable
  workflows, meaning those triggered only by `workflow_call`, take a leading
  underscore.
- **Job names and step names are imperative verb phrases.** Job ids, step ids,
  and matrix keys are exempt.
- **Actions are pinned to exact release tags**, `actions/checkout@v7.0.1`, never
  `@main` and never a tag the publisher moves — `@v7` and `@v7.0` both move.
  Renovate opens the bump pull requests, and it has nothing to open when the pin
  never changes: `frenck/action-app-linter@v2.21` sat still through a repository
  rename and a release that fixed something a consumer was working around,
  because the tag it named was moved onto both.
- **Dependency versions are pinned exactly.** Every `dependencies`,
  `devDependencies`, and `optionalDependencies` entry is a bare version,
  `1.2.3`, never `^1.2.3`, `~1.2.3`, `>=1.2.3`, `*`, `1.x`, or an `||` union.
  Renovate opens those bumps too. `peerDependencies` are the deliberate
  exception: they state what the consumer's own installed copy must satisfy, so
  ranges are correct there and stay.
- **`.tool-versions` pins a fully-specified version on every line**,
  `nodejs <major>.<minor>.<patch>`, never `nodejs 24` or `nodejs lts`.

### Specific to this repository

- **oxfmt formats this repository**, so the command is `npm run format`.
  `LICENSE.md` is exempt, as in every kanso-labs repository, and so are
  `content/` and `kanso/`, which are copies and stay as their sources have them.
- **Code, comments and copy are in English**, in sentence case, in the voice the
  Writing page sets out.
- **No page may take the path of a file in `public/`.** The Brand section's
  files sit there under `brand/`, beside its pages, and `site.test.ts` fails if
  a page's path, `<path>.html` or `<path>/index.html` is one of them. A folder
  of the same name, such as `brand/logo/` beside the Logo page, is fine.

## Content

**The words are the design system's, copied, never rewritten here.** Each source
is a Claude design system artifact; the files under `content/` are copies of
what it serves, and a change belongs in the artifact first, then a fresh copy
here.

| Files                                       | Source                                                                                             |
| ------------------------------------------- | -------------------------------------------------------------------------------------------------- |
| `content/overview.md`, `content/guide/*.md` | The Kanso UI artifact's brand book and guides, the source of truth for Kanso                       |
| `content/components/<Name>/`                | The Kanso artifact's page and preview for each component, the design source of each component page |
| `content/kanso-ui/<Name>.md`                | The Kanso UI artifact's page for each kanso-ui component, for the Code tab                         |
| `kanso/bundle.css`                          | The Kanso artifact's stylesheet                                                                    |
| `content/guide/changelog.md`                | The Kanso artifact's changelog; the brand book has none                                            |

The copies are adapted where the artifact speaks of itself, and only there. Some
of that is done as the page is drawn, and survives a recopy; the rest is edited
into the copy, and **a recopy undoes it, so it has to be made again**:

| File                               | Adapted                                                                                                                                                                                                   | How                                              |
| ---------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------ |
| `content/kanso-ui/*.md`            | A `const { … } = window.KansoLabsKansoUi` line becomes an import from `@kanso-labs/kanso-ui`                                                                                                              | At render, `asImport` in `app/component-docs.ts` |
| `content/overview.md`              | The two bullets on `window.KansoLabsKansoUi` speak of the package instead, the example's `const { … }` line is an import, and "Where this system lives", which is about editing the artifact, is left out | Edited in the copy                               |
| `content/guide/get-started.md`     | The bullet on `window.KansoLabsKansoUi` points at the two packages                                                                                                                                        | Edited in the copy                               |
| `content/guide/product-colours.md` | The example's `const { … }` line is an import                                                                                                                                                             | Edited in the copy                               |
| `kanso/bundle.css`                 | Its `@import` of Material Symbols from Google Fonts is left out, since the frame loads the self-hosted face                                                                                               | Edited in the copy                               |

Every other file under `content/` is its source's, byte for byte, but for two
that are a step ahead of their artifacts since kanso-ui 0.54.0: "Where it
stands" in `content/guide/implementation.md`, at kanso-ui-core 0.6.1, kanso-ui
0.54.0 and react-native-kanso-ui 0.20.0, and the 0.1.1 entry of
`content/guide/changelog.md`. Until the artifacts take them, a recopy undoes
them, so carry them over.

**A component page is split by its own headings.** Every Kanso component page
has the same sections; Overview takes "When to use", Usage "Variants", "States",
"Do and don't" and "What you provide", Specs "Anatomy" and "Tokens",
Accessibility its own, and Code "In code" beside the Kanso UI page. A Do or a
Don't is only ever a line the page itself writes so.

**Kanso keeps Material 3 Expressive's form, short of its oversized sizes.**
Buttons and icon buttons go up to 56px and the FAB is Kanso's 56px one; the
examples never show a larger size, and the props tables mark the larger ones
kanso-ui still accepts as deprecated (`DEPRECATED` in
`app/routes/component.tsx`).

## The Brand section

**The Brand section is brand.kansolabs.org, moved here** in 2026-12: the Kanso
Labs brand, the company's mark, icons, palette, type and rules. Kanso is the
design language; Kanso Labs is the company, and the brand is its. It comes last
in the navigation, after Resources, because it is not part of the design
language: Material and Fluent keep their company's brand off their design sites,
and Spectrum, which keeps one, puts it among its foundations because Adobe's
brand colour is part of its interfaces. Kanso Labs' logo has no hue, and a
product brings its own colour, so the brand is a reference beside the system
rather than one of its foundations.

**The brand lives here: its sources in `brand/`, its files in `public/brand/`.**
It was its own repository, kanso-labs/brand, published at brand.kansolabs.org,
until 2026-12; everything it needed to regenerate its files moved into `brand/`.
Each file is served at `/brand/<its path>`: `colors/`, `guidelines/`, `icons/`,
`logo/`, `social/`, `typography/`, `LICENSE.md`, the three icons browsers look
for at the root, and `kanso-labs-brand.zip`. `public/brand/` is exempt from
oxfmt, as `content/` is.

**Every logo, icon and social image is built, never edited by hand.** The
drawings are in `brand/source/`, and `npm run brand` composes the SVG masters,
renders the PNGs and `favicon.ico`, checks the palette's contrast pairs and
writes the archive, all into `public/brand/`. `Lint` runs it again and fails if
anything under `public/brand/` changes. [`brand/README.md`](brand/README.md)
says how to change the logo, a social image or an icon, and how to set LABS
again. The palette, the guidelines, the type notes and the fonts are kept as
they are, not built.

**One manifest.** `brand/scripts/assets.ts` lists every form, version and image;
the scripts build from it and `app/brand.ts` re-exports it for the pages, so a
new one shows up with its downloads without a change to a page. The contrast
pairs are `brand/scripts/contrast.ts`', which both `brand:build` and the
prerender check (`app/brand.server.ts`), and `brand.test.ts` checks that a pair
below its threshold fails.

**The logo says Labs since 2026-12**: KANSO with LABS under it, at half its cap
height and spaced to its width, and every form named `kanso-labs-*`.

**The logo's old names keep answering.** Each `kanso-*` file the logo had before
it took Labs, all 78 under `public/brand/logo/`, is a copy of the `kanso-labs-*`
file that replaced it, so a link to an old address lands on today's logo.
`brand:build` writes them, and `brand.test.ts` holds each to its replacement.
The site's own pages draw only the new names, and the archive holds only them.

**The site's icons and social card are the brand's.** `public/`'s favicons, app
icons and `og-card-1200x630.png` and `public/brand/`'s three root icons are
copies `brand:build` makes, which `brand.test.ts` holds to the brand's. The
site's leaf (`app/components/marks.tsx`) and the Brand pages' logos are drawn
from `public/brand/` itself.

**The header signs the site with the leaf, "Kanso" in words and "Design system
by Kanso Labs" under it** (`SiteHeader` in `app/components/site.tsx`), the one
place the leaf goes beside a name other than Kanso Labs. The descriptor is what
keeps the leaf beside "Kanso" from reading as the logo with Labs taken off, so
it is never left out except on a phone, under 600px, where "Kanso" stays in
words; and no name here is ever set in the logo's spaced capitals. Every page
title ends in "Kanso", the home page's is "Kanso · Design system by Kanso Labs",
and the Brand pages, the company's, end in "Kanso Labs" (`site` in
`app/meta.ts`). The favicon stays the leaf.

**The words are brand.kansolabs.org's page's**, in `app/routes/brand.tsx`,
adapted only where the page spoke of itself: "Every file on this page" is "Every
file in the brand", "the code that builds this page" is "the code that builds
the files", and the privacy note is `/privacy`. The Colour page's "The build
fails if one falls short" holds: the prerender throws on a pair below its
threshold.

**brand.kansolabs.org was removed, not redirected.** Its old addresses no longer
answer, so nothing here forwards them: no link in the kanso-labs repositories
points there any more.

## Tokens and themes

**Every token is read from the installed kanso-ui, never copied.** The Tokens
pages, the specs tables and the demos read `@kanso-labs/kanso-ui/tokens.css` and
kanso-ui-core's usage notes, which are not published to npm and are read from
`.design-sync/artifact/notes.json` on GitHub at the kanso-ui-core version
kanso-ui was built with. A Renovate bump of kanso-ui moves them all.

**Nothing of any one product is on the site.** Kanso and Kanso UI are open
products anyone can build on, so a product's colour is shown with
kanso-ui-core's sample, `demoProductThemes.violet`, which belongs to no product:
in the product switch, the Tokens pages, the Product colours demo and the home
page's cover. kanso-ui does not re-export it, so kanso-ui-core is a dependency
of the site's own, at the version kanso-ui is built with, which `tokens.test.ts`
checks and Renovate's `kanso-ui` group keeps.

**The site does not load `tokens.css`.** Its declarations on `:root` under
`prefers-color-scheme` win over kanso-ui's scheme pin, so a page that loads it
cannot have a theme switch. The Vite plugin in `vite.config.ts` writes
`app/styles/generated/tokens.css` from it instead, in a form the switch can pin:
colours as `light-dark()`, the rest under `data-scheme`, and the sample's under
`data-product="violet"` (`app/schemes.ts`). The values are `tokens.css`'s own,
and the sample's are its theme's `changes`, written as `productThemeStyle`
writes them. `app/appearance.ts` sets the reader's choice on `<html>`, with
kanso-ui's own `colorScheme` classes beside the attributes, and an inline script
sets it before the page paints. A product colour a reader chose before the
switch offered the sample opens in the sample.

**Props come from each library's declarations.** kanso-ui's are in
`node_modules`. react-native-kanso-ui is not installed, since it would bring
React Native and its Expo peers: the build reads the `.d.ts` files out of its
npm tarball at `REACT_NATIVE_KANSO_UI` in `app/declarations.server.ts`, which
Renovate bumps through the custom manager in `.github/renovate.json`.

## Analytics

**The site counts visits with Google Analytics 4 behind Google Consent Mode
v2**, through kansolabs.org's `analytics.js`, loaded by the `<script>` tag in
`app/root.tsx` with `data-banner="none"`, since the site draws the banner itself
in kanso-ui (`app/components/analytics.tsx`). The measurement ID,
`G-0GR4GNHHLM`, is the kanso-ui property's, which the Storybooks use too. The
Brand pages count in it as every other page does, so their visits and downloads
are there from 2026-12; before, brand.kansolabs.org counted them in
kansolabs.org's property, `G-G5J7LFENG0`.

**Ads signals are denied for everyone. Analytics storage is denied in the EEA,
the UK and Switzerland, and granted elsewhere.** Google applies that default by
the visitor's IP. Whether to show the banner that asks is decided from the
browser's time zone, since Pages gives a static site no geo header: every
`Europe/` zone, the EU's zones elsewhere in the tz database, and a zone that
says nothing, such as `UTC`, ask. Where it asks, gtag.js is not loaded until the
visitor allows it, so nothing reaches Google before then. Elsewhere it loads at
once, with a notice that offers to opt out, and `/privacy` keeps the switch
within reach from the footer.

**The visitor answers once for every Kanso Labs site.** The choice is the
`kl_consent` cookie on `.kansolabs.org`, kept 13 months, which the other Kanso
Labs sites and apps read and write too: `granted` or `denied` is an answer
everywhere, and `notice` means the visitor closed the notice outside the consent
regions, which leaves analytics on there and counts as no answer where the site
asks. On any other host the cookie is the host's own. A choice an older copy
kept in the site's local storage under `kanso-labs:analytics` is moved into the
cookie the first time, and the old key removed. Every site keeps that contract,
so change it in all of them together.

**GA's cookies stay on the site's own host** (`cookie_domain: 'none'`), so each
site keeps its own client IDs, and **nothing is sent from a host outside
kansolabs.org**, so `npm run dev` and `npm run preview` draw the banner but
never count in the live property.

**Which events are collected is set in GA, not here.** Enhanced measurement on
the web stream records page views, scrolls, outbound clicks and file downloads,
which is what `/privacy` lists; switch on another of its events and the note has
to say so too.

**The banner is fixed to the foot of the viewport**, so it moves nothing on the
page when it appears after hydration. The prerendered page cannot know a
visitor's choice, which is why nothing about it is drawn on the server.

## Search

**Pagefind indexes the built pages**, between the prerender and
`scripts/site.ts`, so it sees each page once, at `<path>/index.html`. Only what
is inside a page's `data-pagefind-body` is indexed: its `<main>`, without the
breadcrumbs and the page's neighbours. The search dialog
(`app/components/search.tsx`) matches page titles itself and loads
`/pagefind/pagefind.js` the first time it opens.

## Deploys

`Deploy pages` builds every pull request and publishes every push to `main`.
`scripts/site.ts` copies each page from `<path>/index.html` to `<path>.html`,
which Pages serves at `<path>` directly, and one of the copies is `404.html`.
**The not-found route matches every path and draws the same thing at each**, so
`404.html` hydrates under whatever address it is served for; the layout works
out the current page only for paths the site map knows.

**The custom domain is a repository setting, not a file.** design.kansolabs.org
is set under Settings › Pages. Its DNS is a CNAME to `kanso-labs.github.io` on
Cloudflare, DNS only, so GitHub issues the certificate itself.

## Commits and pull requests

Pull requests are squash-merged, with the pull request title as the commit
subject, so that title is the one line that reaches `main`. It is a Conventional
Commit, and `Lint` runs it through commitlint. Dependabot raises security
updates only, with the `deps` prefix; Renovate owns version updates.

**Every pull request carries screenshots.** A visible change shows before and
after, in light and dark, and in the sample product colour where it applies. A
change that is not visual shows its result where a picture helps, such as a test
or CI run. They live on a branch of their own,
`pr-assets/<pull request number>`, never on the pull request's branch, and the
body links them. `npm run test:pages` writes a full-page screenshot of each kind
of page into `test-results/pages/`.

## Traps

**A fresh worktree has no `node_modules`**, so the first `npm run lint` fails in
a way that looks like a broken branch. Run `npm ci` first.

**The build reads from the network**: kanso-ui-core's notes from GitHub and
react-native-kanso-ui's tarball from npm. Offline, it fails.

**`app/styles/generated/` is the build's.** It is ignored by git and rewritten
every time Vite starts; edit `app/schemes.ts`, not the file.

**Material Symbols is cut down to the icons the site draws** after the build, by
`scripts/symbols.ts`, which takes the names from the built pages and from
`<Icon name=…>` and `icon: '…'` in `app/`. An icon whose name is built at run
time some other way is missed and draws as its name in letters, which
`tests/pages.spec.ts` fails. The face keeps the weight and fill axes, so
`k-icon--fill` draws filled; the grade and optical-size axes would add
megabytes, so `GRAD` and `opsz` in `bundle.css` change nothing. `npm run dev`
serves the whole font.
