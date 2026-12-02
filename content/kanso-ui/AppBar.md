# AppBar

The bar at the top of a page that carries its title, a way back and one or two actions.

It follows Material Design's app bar in its three recommended sizes: `sm` is the
small bar, and `md` and `lg` are the medium and large flexible bars, whose
heights are minimums so a subtitle or a wrapping headline grows the bar instead
of being cut off. Centre alignment is a setting on every size rather than a
variant of its own, as in the current spec.

## When to use

- At the top of a page or a pane, to name it and hold its back or menu button
  and its actions.
- `sm` when the title is a short label; `md` or `lg` when it deserves more
  weight or needs a subtitle.
- To move between an app's top-level destinations, reach for `NavigationBar`
  (compact windows) or `NavigationRail` (medium and wider) instead.

## What you provide

- `headline`: the page's title. It is the page's `<h1>` unless `headingLevel`
  says otherwise.
- `leading`: usually a back or menu `IconButton`, with an `aria-label`.
- `trailing`: actions at the far end, usually `IconButton`s.
- The bar renders a `<header>` and paints its own surface. A `pinned` bar needs
  a scrolling ancestor to stick inside: the window, or an element with its own
  overflow.

## Props

- `size`: `'sm' | 'md' | 'lg'` (default `'sm'`). `sm` is a fixed 64px bar;
  `md` and `lg` hug their text and take a larger headline type role.
- `align`: `'start' | 'center'` (default `'start'`), where the text sits.
- `subtitle`: a second line under the headline, in the muted body type. Makes
  `md` and `lg` taller.
- `kicker`: a line over the headline in `md` and `lg`, in label medium on
  on-surface-variant, naming where the screen sits, such as the parent a
  detail screen opened from (it may hold a link back). Makes the bar taller by
  its line and goes as the bar collapses. `sm` draws none.
- `headingLevel`: `1`–`6` (default `1`). Lower it for a bar beside another bar
  (one per pane) or under a page heading of its own.
- `scrolled`: fills the bar with the surface-container colour to separate it
  from content scrolled beneath, the spec's fill in place of a shadow.
  Controlled: only the app knows which element scrolls.
- `collapsed`: shrinks a flexible bar to the small bar's height and headline,
  dropping the kicker and keeping the subtitle. Ignored on `sm`. Controlled.
- `pinned`: holds the bar at the top of its scroll container, painted over the
  content.
- `contentInset`: where the content starts on each edge (default: the spacing
  scale's `lg` step, the spec's margin). Set it to the page's gutter.
- `contentMaxInlineSize`: the widest the row runs before it centres, to line up
  with a page whose content sits in a measure. The surface still spans the bar.
- `render`: swaps the element that is rendered.

`useAppBarScroll()` derives `scrolled` and `collapsed` from the element the page
scrolls in: pass its `ref` to the bar and its `onScroll` to that element. Give
that element `overflow-anchor: none` so a collapsing bar stays steady.

## Example

```jsx
const { AppBar, IconButton } = window.KansoLabsKansoUi
<AppBar
  headline="Headline"
  leading={<IconButton aria-label="Back"><BackIcon /></IconButton>}
  trailing={<IconButton aria-label="More"><MoreIcon /></IconButton>}
/>
<AppBar size="lg" headline="Headline" subtitle="Supporting line" />
```

Spec: https://m3.material.io/components/app-bars/specs
