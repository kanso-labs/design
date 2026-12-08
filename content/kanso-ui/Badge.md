# Badge

A small mark on the corner of what it wraps, usually an icon, that flags something new there: a 6px dot, or with `count` Kanso's count, a 20px pill holding a number.

It is Kanso's badge on Material Design's badges page: both sizes are `ink`, the count an `ink` pill under `on-ink`, 11px bold with tabular figures, with a 2px ring that parts it from what it sits on. The ring is `--kui-color-ring`, `paper` unless something sets it, and the surfaces with a fill of their own set it to that fill, so the ring reads as a gap in the ground: Card, a selected List or Table row, NavigationBar, NavigationPane, SpotlightCard, Toolbar, Dialog, Sheet, SearchView and the anchored surfaces — Menu, Select, ComboBox, Popover and the date pickers'. A mark standing in a line of text, or in a navigation destination beside its label, wears none.

On a SpotlightCard the mark inverts, since an `ink` mark would sink into its fill: it is drawn in `on-spotlight` with its count in `spotlight`, the pair the card's own text uses. Every other surface above sets the mark back to `ink`, so a card, a toolbar, a selected row or an overlay opened from the spotlight keeps the `ink` mark on its own fill.

## When to use

- To flag that something behind an icon or a control has changed, or how many new things wait there.
- Without children, as a mark standing in the line after a label.
- On a tab or a navigation destination, reach for that part's own `badge` prop (`Tabs.Tab`, `NavigationBar.Item`, `NavigationPane.Item`) rather than wrapping it yourself.
- For a read-only label beside a word, such as a status or a version, use `Tag`.

## What you provide

- `children`: the element the mark sits on, usually a 24dp icon. Leave it out to draw the mark alone in the line.
- The mark is hidden from assistive technology, so put what it says in the name of the control it sits on: `aria-label="Notifications, 3 new"`, so the name a speech-input user says is the name the control has. A badge standing in a line of text says it in `label` instead.
- On a ground of your own, one none of the surfaces above draws, set `--kui-color-ring` to that ground's colour on an element around the badge. Where an `ink` mark would sink into it, set `--badge-mark-color` and `--badge-count-color` there too. These two are the badge's own CSS properties, not colour roles: kanso-ui-core has no such tokens, and a `ThemeScope` theme does not pass them.

## Props

- `count`: `number` — draws Kanso's count holding this number. Left out, the badge is the small dot. A count of `0` still draws, so leave the badge out when there is nothing to count.
- `max`: `number`, default `999` — the largest count shown as itself. Above it the badge reads `max` and a plus, as `999+`.
- `label`: `string` — what a screen reader hears in the mark's place, the count with the words that say what it counts, "3 left". It is drawn nowhere. Give it to a badge standing in a line of text, after the title it counts for; on a control's icon leave it out.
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

<Text>
  Tasks <Badge count={3} label="3 left" />
</Text>
```

Spec: https://m3.material.io/components/badges/specs, in Kanso's colours and metrics.
