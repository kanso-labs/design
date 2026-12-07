# ListItem

A single list row, flat on the paper: a title with optional leading content, a line under it, an overline and trailing content.

It is Kanso's row, the one `List` draws: 60px, or 44px with `density="compact"`, 16px in from either end with 12px between the slots, its content centred top to bottom. The title is 16 on 22 at weight 500 in `ink`; the line under it and an overline are 13 on 18 in `ink-muted`; and the trailing slot is set in mono with tabular figures. An interactive row takes Kanso's hover and focus layers, ripples at its pressed layer, and draws a 2px `focus-ring` 2px in from its edge. A ListItem draws no hairline of its own, so a `Separator` placed between rows stays. Nothing truncates: a long title wraps and the row grows.

## When to use

- One row on its own, or a few presenting rows composed inside an outlined Card with a Separator between them.
- `density="compact"` for one-line rows on the web.
- A pressable row that does one thing: set `interactive`.
- Reach for **List** when rows need selection, keyboard navigation between them, sections or paging, and **ListBox** for a list of selectable options.

## What you provide

- The title as `children`.
- A container with a width; the row fills its parent.
- For an interactive row, an `onClick` (or other handlers) to act on the press.

## Props

Takes any HTML attributes for the element it renders.

- `density`: `'default' | 'compact'` (`ListItemDensity`, default `'default'`) — Kanso's 60px row, or its 44px row for one-line rows on the web. A row whose text wraps grows past either.
- `interactive`: renders a `<button>` that takes Kanso's hover and focus layers and ripples at its pressed layer, for a row that is itself pressable, such as one that opens what it names. Its name is its text, title first. Off (the default), it renders a `<div>` that only presents, and takes no click or pointer handlers: `onClick` and the rest are accepted only with `interactive`.
- `isDisabled`: draws the row in Kanso's disabled treatment, its text and its leading and trailing content at 38% of `ink`. Kanso's page leaves out a row that cannot be used rather than disabling it, so prefer that. An interactive row's button is disabled outright; a presenting row is marked `aria-disabled`.
- `leading`: content before the title: an avatar, as Kanso leads a row a person did, the time, as it leads a row time orders, an icon, or on a row that is not `interactive`, a checkbox. Hide an avatar with its `decorative` when the row's text names the person.
- `supporting`: the line under the title, Kanso's meta line: 13px in `ink-muted`, such as a date and who did it, or a status in words.
- `overline`: a line above the title, in the same 13px `ink-muted` — a category, a date, a status.
- `trailing`: content after the title, set in Kanso's mono figure: an amount with its sign, a chevron on a row that opens something, or on a row that is not `interactive`, a control. One thing, never two.

## Example

```jsx
const { Card, ListItem, Avatar } = window.KansoLabsKansoUi
<Card padding="none" variant="outlined">
  <ListItem
    interactive
    leading={<Avatar decorative name="Ada Lovelace" />}
    supporting="Supporting line"
    trailing="+01.00"
  >
    Ada Lovelace
  </ListItem>
</Card>
```

Spec: https://m3.material.io/components/lists/specs, drawn as Kanso's row.
