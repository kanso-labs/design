# Breadcrumbs

A trail of links back up a hierarchy, ending at the page you are on.

The trail is an ordered list. React Aria makes the last item the current one and
marks it `aria-current="page"`; it is drawn as plain text in the full-strength
on-surface colour rather than as a faded, disabled link, so the page you are on
is the most legible item in the row. Every earlier item is a link in the row's
muted colour, underlined on hover, followed by a chevron that points further in
and mirrors in right-to-left layouts. The row wraps rather than scrolling or
truncating when it runs out of room.

## When to use

- At the top of a page deep in a hierarchy, to show where it sits and give a
  way back to each level above it.
- For an app's top-level destinations, use `NavigationBar` or `NavigationRail`;
  for a nested set of links with the current one marked, `NavigationTree`.

## What you provide

- `aria-label` or `aria-labelledby` to name the trail.
- One `Breadcrumbs.Item` per level, in order. Give each an `href`, except the
  last, which is never a link.
- For a page that routes on its own, give each item an `id` and the trail an
  `onAction`, which reports the key that was pressed.

## Props

Extends React Aria's `Breadcrumbs`.

- `isDisabled`: disables every link in the trail. The current item keeps its
  full colour.
- `onAction`: called with the pressed item's key, for items without an `href`.
- `className` and `style` land on the list.

## Parts

### `Breadcrumbs.Item`

- `children`: the item's label.
- `href`: where it leads. Leave it out on the current item, and on items the
  trail's `onAction` handles.
- `id`: the key `onAction` reports.
- `rel` and `target`: passed to the link.

## Example

```jsx
const { Breadcrumbs } = window.KansoLabsKansoUi
<Breadcrumbs aria-label="Label">
  <Breadcrumbs.Item href="#first">First item</Breadcrumbs.Item>
  <Breadcrumbs.Item href="#second">Second item</Breadcrumbs.Item>
  <Breadcrumbs.Item>Third item</Breadcrumbs.Item>
</Breadcrumbs>
```

Spec: Material Design has no breadcrumbs page. The row takes the top app bar's
muted content colour and each link the text button's label-large type
(https://m3.material.io/components/app-bars/specs,
https://m3.material.io/components/buttons/specs).
