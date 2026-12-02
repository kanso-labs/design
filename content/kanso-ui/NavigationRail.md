# NavigationRail

The column of top-level destinations a medium or wider window keeps along its leading edge.

It follows Material Design's navigation rail in both its forms: collapsed, a
96px column with each label under its icon, and expanded, 220–360px wide with
each destination a 56px horizontal pill. The expanded rail is what the spec has
replace the navigation drawer. Both sit on the surface colour with their content
44px from the top.

## When to use

- For an app's top-level destinations on medium and wider windows, alongside
  `NavigationBar` on compact ones.
- Expanded, where the window has room for labels beside the icons.
- For a deeper tree of links, reach for `NavigationTree`.

## What you provide

- `aria-label`: the rail is a `<nav>`, and a page usually has more than one
  navigation landmark, so name it.
- `NavigationRail.Item` children, each with an `href`, an `icon` and its label.
- `selectedRoute`: the current route; the matching item gets the active
  indicator and `aria-current="page"`.
- A container with a height: the rail fills the height of what holds it. When
  the destinations need more room than that, they scroll in their own block
  under the header.
- Each destination is a React Aria `Link`, so it routes through the app's
  `RouterProvider` when there is one.

## Props

- `isExpanded`: `boolean` (default `false`). Expanded draws each destination as
  a pill with its label beside the icon.
- `header`: what sits above the destinations, 40px clear of the first one,
  usually a menu button that toggles `isExpanded`.
- `fab`: the screen's floating action button, a `NavigationRail.Fab`, drawn
  under the header and above the destinations.
- `selectedRoute`: `string`, matched against each item's `href`.
- `render`: swaps the element that is rendered.

## Parts

### `NavigationRail.Item`

- `href` (required), `icon` (required, drawn at 24px) and the label as
  `children` (required).
- `badge`: `true` for a small dot, or a number for a large badge on the icon.
- `badgeLabel`: what the badge says in words ("3 new"), joined to the item's
  accessible name while the badge is drawn.
- `isCurrent`: marks the item current in place of the `selectedRoute` match,
  for a nested route; `false` turns the match off.

### `NavigationRail.Fab`

- The 56dp FAB, its icon (as `children`) alone in the collapsed rail and named
  by `label`, and the extended FAB with `label` beside the icon in the
  expanded rail. Takes `Fab`'s props otherwise: `tone`, `variant`, `href`.

## Example

```jsx
const { NavigationRail, IconButton } = window.KansoLabsKansoUi
<NavigationRail
  aria-label="Label"
  selectedRoute="/first"
  isExpanded={expanded}
  header={<IconButton aria-label="Menu" aria-expanded={expanded}
    onPress={toggle}><MenuIcon /></IconButton>}
>
  <NavigationRail.Item href="/first" icon={<FirstIcon />}>First item</NavigationRail.Item>
  <NavigationRail.Item href="/second" icon={<SecondIcon />}>Second item</NavigationRail.Item>
</NavigationRail>
```

Spec: https://m3.material.io/components/navigation-rail/specs
