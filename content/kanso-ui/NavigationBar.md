# NavigationBar

The bar of three to five top-level destinations a phone keeps at the bottom of its screen, below 840px. From there, `NavigationPane` holds the same destinations in the same order.

It follows Kanso's NavigationBar page: 72px on `kanso-surface` with a `divider` hairline along its top, 8px above the destinations, 12px below and 4px at either end. Each destination takes an equal column, its 24px icon in a 56 by 32 pill and its label in `t-caption` at weight 500 4px under it, both in `ink-muted`. The current destination's pill is `ink` with its icon in `on-ink`, its label `ink` at weight 700, and it takes `currentIcon` where one is given. Hover, focus and press lay Kanso's 8%, 10% and 12% layers on the pill, the ring is Kanso's 2px of `focus-ring` 2px outside the destination, and the pill fades over 150ms, at once under reduced motion.

The bar keeps that form at every width: it has no wider form of its own. The bar sets `--kui-color-ring` to its surface, so a badge's ring reads as a gap in the bar and as a cut in the current destination's `ink` pill. Under forced colours the hairline is a border in the mode's text colour.

## When to use

- For an app's three to five top-level destinations below 840px.
- From 840px, render a `NavigationPane` with the same destinations in the same order. For switching views within a page, use `Tabs`.

## What you provide

- `aria-label`: the bar is a `<nav>`, and a page usually has more than one navigation landmark, so name it.
- Three to five `NavigationBar.Item` children, each with an `href`, an `icon` and its label as children. Keep a label to one word.
- `selectedRoute`: the current route. Each destination is a React Aria `Link`, so it routes through the app's `RouterProvider` when there is one.
- To clear a phone's home indicator, give the bar its own bottom padding, which replaces the 12px rather than adding to it: `calc(12px + env(safe-area-inset-bottom))`.

## Props

- `selectedRoute`: `string`, matched exactly against each item's `href`. The match carries `aria-current="page"` and the current look.
- `render`: swaps the element that is rendered.

## Parts

### `NavigationBar.Item`

- `href` (required): where it goes, and what `selectedRoute` is matched against.
- `icon` (required): the destination's icon, drawn at 24px, outlined where it has two forms.
- `children` (required): the label.
- `currentIcon`: the icon drawn while the destination is current, Kanso's filled form of the outlined icon, so the current destination changes shape as well as colour. Left out, `icon` is drawn in both states.
- `badge`: `true` for a small dot, or a number for a large badge on the icon.
- `badgeLabel`: what the badge says, in words and in the reader's language ("3 new", or "new" for the dot). It follows the label in the item's accessible name, and is read only while the badge is drawn.
- `isCurrent`: marks the item current in place of the `selectedRoute` match, for a route nested under it (`/first/42` under `/first`); `false` turns the match off.
- A label stays on one line and one longer than its column is cut short with an ellipsis, its full text in the browser's tooltip and in the accessible name. Once the reader has enlarged their text, a label takes further lines instead and the bar grows to hold them.
- Accepts React Aria `Link` props otherwise; `className` and `style` may be functions of its render state.

## Example

```jsx
const { NavigationBar } = window.KansoLabsKansoUi

<NavigationBar aria-label="Main" selectedRoute="/first">
  <NavigationBar.Item currentIcon={<FirstIconFilled />} href="/first" icon={<FirstIcon />}>
    First
  </NavigationBar.Item>
  <NavigationBar.Item badge={3} badgeLabel="3 new" href="/second" icon={<SecondIcon />}>
    Second
  </NavigationBar.Item>
  <NavigationBar.Item href="/third" icon={<ThirdIcon />}>Third</NavigationBar.Item>
</NavigationBar>
```

Spec: Kanso's NavigationBar page, on Material Design's navigation bar, https://m3.material.io/components/navigation-bar/specs
