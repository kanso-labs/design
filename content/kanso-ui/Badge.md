# Badge

A small mark on the corner of what it wraps, usually an icon, that flags something new there: a 6dp dot, or with `count` a 16dp badge holding a number.

It follows Material Design's badges page: both sizes use the error colour pair on a full corner, and the count is set in label small with tabular figures.

## When to use

- To flag that something behind an icon or a control has changed, or how many new things wait there.
- Without children, as a mark standing in the line after a label.
- On a tab or a navigation destination, reach for that part's own `badge` prop (`Tabs.Tab`, `NavigationBar.Item`, `NavigationRail.Item`) rather than wrapping it yourself.
- For a read-only label beside a word, such as a status or a version, use `Tag`.

## What you provide

- `children`: the element the mark sits on, usually a 24dp icon. Leave it out to draw the mark alone in the line.
- The mark is hidden from assistive technology, so put what it says in the name of the control it sits on: `aria-label="Notifications, 3 new"`.

## Props

- `count`: `number` — draws the large badge holding this number. Left out, the badge is the small dot. A count of `0` still draws, so leave the badge out when there is nothing to count.
- `max`: `number`, default `999` — the largest count shown as itself. Above it the badge reads `max` and a plus, as `999+`.
- `render`: another element to render in place of the wrapping `<span>`.

The number is formatted in the page's locale, and the mark stays on the trailing corner in right-to-left layouts. `className` and `style` land on the element wrapping what the badge is drawn on.

## Example

```jsx
const { Badge, IconButton } = window.KansoLabsKansoUi

<IconButton aria-label="Notifications, 3 new">
  <Badge count={3}>
    <BellIcon />
  </Badge>
</IconButton>
```

Spec: https://m3.material.io/components/badges/specs
