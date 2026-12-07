# AppBar

The bar at the top of a page that carries its title, a way back and one or two actions.

It follows Kanso's AppBar page, keeping Material Design's flexible bars' collapse, in two variants:

- **`phone`**, the default, is Kanso's top bar: a 56px row on `paper` with no divider, the leading slot — an avatar, or Back on a page below a destination — at the start and the trailing actions at the end. `size` adds Kanso's page head under it: `md` and `lg` run a second row holding the date line (`kicker`) in `t-label` at weight 500 and `ink-muted`, the headline in `t-headline` (`md`) or `t-display` (`lg`), and a subtitle in `t-body-small` and `ink-muted`, 8px under the top bar and 24px above the bar's foot. The bars are 128px and 140px, 150px and 162px with a subtitle, and a kicker adds 20. The heights are minimums, so a headline long enough to wrap makes its bar taller. `sm` and a collapsed bar set the headline in `t-section`, 22/28 in the voice face.
- **`web`** is Kanso's web app bar: a 64px row on `paper` with a `divider` below it, the product's name at the start, a `search` slot in a `<search>` landmark filling up to 480px in the middle of the bar, and the actions at the end. It is one row at every `size`, the bar Kanso puts at the top of every web window 840px and wider. Narrower, in a split view or zoomed in, the search shrinks before the headline does.

Every slot is `ink`, the colour Kanso's icon buttons draw in. Kanso's bars change no fill on scroll: `scrolled` draws the web bar's `divider` hairline under a phone bar instead. Under forced colours the hairline is an edge in the mode's text colour.

## When to use

- At the top of a page or a pane, to name it and hold its back button, its avatar and its actions.
- `sm` when the title is a short label; `md` or `lg` for a screen's page head, with the date line over the headline.
- `web` at the top of a product's web window, with the product's name and its search.
- To move between an app's top-level destinations, reach for `NavigationBar` below 840px or `NavigationPane` from there instead.

## What you provide

- `headline`: the page's title. A phone bar's headline is the page's `<h1>` unless `headingLevel` says otherwise. A web bar's names the product rather than the page, whose title is the page's own `h1`, so there it is plain text unless a level is given.
- `leading`: on a phone, the signed-in person's avatar in an icon button, or Back on a page below a destination; on the web, usually nothing.
- `trailing`: actions at the far end, usually `IconButton`s, and on the web Kanso's one Add button before them.
- `search`: a web bar's search, usually a `SearchField`. Kanso's phone bar has a Search icon button among its actions instead, so a phone bar draws none.
- The bar renders a `<header>` and paints its own `paper`. A `pinned` bar needs a scrolling ancestor to stick inside: the window, or an element with its own overflow.

## Props

- `variant`: `'phone' | 'web'` (default `'phone'`).
- `size`: `'sm' | 'md' | 'lg'` (default `'sm'`). `sm` is the 56px top bar alone; `md` and `lg` add the page head. The web bar is one row at every size.
- `kicker`: the date line over the headline in a phone's `md` and `lg`: the date, or where the screen sits, such as the parent a detail screen opened from, which it may hold as a link back. Makes the bar taller by its line and goes as the bar collapses. `sm` and the web bar draw none.
- `subtitle`: a second line under the headline, in `t-body-small` and `ink-muted`.
- `headingLevel`: `1`–`6`. Default `1` on a phone, none on the web. Lower it for a bar beside another bar (one per pane) or under a page heading of its own.
- `scrolled`: draws the `divider` hairline under a phone bar, to separate it from content scrolled beneath. The web bar always has it. Controlled: only the app knows which element scrolls.
- `collapsed`: moves a phone bar's page head into its top bar, the headline in `t-section`, and shrinks the bar to 56px with the expressive motion, which reduced motion turns off. The kicker goes; the subtitle stays. Ignored on `sm` and on the web bar. Controlled.
- `pinned`: holds the bar at the top of its scroll container, painted over the content.
- `contentInset`: where the content starts on each edge. Default Kanso's page margin, 16px on a phone and 24px on the web bar. Set it to the page's gutter where that differs.
- `contentMaxInlineSize`: the widest the row runs before it centres, to line up with a page whose content sits in a measure. The `paper` still spans the bar.
- `align`: deprecated. `'center'` still centres the text on the bar and warns once in development; Kanso's bars start their text at the start, so leave it out.
- `render`: swaps the element that is rendered.

`useAppBarScroll()` derives `scrolled` and `collapsed` from the element the page scrolls in, and counts on a 56px bar: pass its `ref` to the bar and its `onScroll` to that element. Give that element `overflow-anchor: none` so a collapsing bar stays steady.

## Example

```jsx
const { AppBar, Button, IconButton, SearchField } = window.KansoLabsKansoUi

<AppBar
  headline="Headline"
  kicker="Label"
  leading={<IconButton aria-label="Back"><BackIcon /></IconButton>}
  size="md"
  trailing={<IconButton aria-label="More"><MoreIcon /></IconButton>}
/>

<AppBar
  headline="Product"
  search={<SearchField label="Search" placeholder="Search" />}
  trailing={<Button variant="filled">Add</Button>}
  variant="web"
/>
```

Spec: Kanso's AppBar page, on Material Design's app bars, https://m3.material.io/components/app-bars/specs
