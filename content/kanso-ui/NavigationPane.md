# NavigationPane

The column of top-level destinations at the start of a product on the web, from 840px. Under a section heading it also holds a short list of places the reader returns to, such as their projects, each led by an avatar and ending in a figure.

It follows Kanso's NavigationPane page: 248px wide and flat on `paper`, with 20px above and below its rows and 12px at either side, the rows stacking 4px apart. An item is 44px, its 22px icon and its label in `ink-muted`. The current item is lifted onto `kanso-surface` with `shadow-1` and an `accent` selection bar, its label `ink` at weight 600, and takes `currentIcon` where one is given. Hover, focus and press lay Kanso's 8%, 10% and 12% layers, and the ring is Kanso's 2px of `focus-ring`. A label the reader has enlarged wraps, growing its row. The pane has no motion: the current row changes with the page.

A section's heading is an `h2` at 13/18 and weight 600 in `ink-muted`, 20px below what comes before it and 6px above its rows. The section is an item of the pane's list holding the heading and a list of its own, named by the heading, so a screen reader says which section a row is in and how many rows it holds.

The pane sets `--kui-color-ring` to its own `paper`, and the current row to its `kanso-surface`, so a badge's ring reads as a gap in whatever ground it sits on.

## When to use

- For a product's top-level destinations on a window 840px or wider. Below that, render a `NavigationBar` with the same destinations in the same order.
- For a short list of places the reader returns to, under a `NavigationPane.Section`.
- It replaces `NavigationRail` and `NavigationTree`, both deprecated. The pane nests nothing: a group of destinations goes in a section, and deeper pages take `Breadcrumbs`.
- For switching views within a page, use `Tabs`.

## What you provide

- `aria-label`: the pane is a `<nav>`, and a page usually has more than one navigation landmark, so name it.
- `NavigationPane.Item` children, each with an `href`, an `icon` and its label, and `NavigationPane.Section`s holding more of them.
- `selectedRoute`: the current route. Each destination is a React Aria `Link`, so it routes through the app's `RouterProvider` when there is one.

## Props

- `selectedRoute`: `string`, matched exactly against each item's `href`. The match carries `aria-current="page"` and the current row's look. Mark one destination current at most.
- `render`: swaps the element that is rendered.
- `className` and `style` land on the `<nav>`.

## Parts

### `NavigationPane.Item`

- `href` (required): where it goes, and what `selectedRoute` is matched against.
- `icon` (required): the destination's icon, outlined where it has two forms, or an `Avatar` for a place such as a project.
- `children` (required): the label.
- `currentIcon`: the icon drawn while the destination is current, Kanso's filled form of the outlined icon, so the current destination changes shape as well as colour. Left out, `icon` is drawn in both states.
- `trailing`: a figure at the row's end, in mono and `ink`. Wrap it in an element of your own to colour it. Name the row by what the figure means, starting with its label: `aria-label="First project, total 241.86"`.
- `badge`: `true` for a small dot on the icon, or a number for a count at the row's end.
- `badgeLabel`: what the badge says, in words and in the reader's language, "3 new". It follows the label in the accessible name, and is read only while the badge is drawn.
- `isCurrent`: marks the item current in place of the `selectedRoute` match, for a route nested under it (`/first/42` under `/first`); `false` turns the match off.
- Accepts React Aria `Link` props otherwise; `className` and `style` may be functions of its render state, and `ref` lands on the link.

### `NavigationPane.Section`

- `title` (required): the section's heading, an `h2`.
- `children`: its `NavigationPane.Item`s.
- `className` and `style` land on the section's list item.

## Example

```jsx
const { Avatar, NavigationPane } = window.KansoLabsKansoUi

<NavigationPane aria-label="Main" selectedRoute="/first">
  <NavigationPane.Item currentIcon={<FirstIconFilled />} href="/first" icon={<FirstIcon />}>
    First item
  </NavigationPane.Item>
  <NavigationPane.Item badge={3} badgeLabel="3 new" href="/second" icon={<SecondIcon />}>
    Second item
  </NavigationPane.Item>
  <NavigationPane.Section title="Projects">
    <NavigationPane.Item
      aria-label="First project, total 241.86"
      href="/projects/first"
      icon={<Avatar group name="First project" size="sm" />}
      trailing="241.86"
    >
      First project
    </NavigationPane.Item>
  </NavigationPane.Section>
</NavigationPane>
```

Spec: Kanso's NavigationPane page, in place of Material Design's navigation rail, https://m3.material.io/components/navigation-rail/specs
