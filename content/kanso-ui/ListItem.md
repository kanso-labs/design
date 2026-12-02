# ListItem

A single static list row: a headline with optional leading content, supporting line, overline and trailing content.

It is the row the Material Design lists spec draws: a 56px one-line container with a body-large headline and a body-medium supporting line. One extra line (supporting or overline) makes the 72px two-line item; an overline with a supporting line makes the 88px three-line item, where the leading and trailing slots move to the top of the row. Nothing truncates: a long headline wraps and the row grows.

## When to use

- One row on its own, or a few presenting rows composed inside an outlined Card with a Separator between them.
- A pressable row that does one thing: set `interactive`.
- Reach for **List** when rows need selection, keyboard navigation between them, sections or paging, and **ListBox** for a list of selectable options.

## What you provide

- The headline as `children`.
- A container with a width; the row fills its parent.
- For an interactive row, an `onClick` (or other handlers) to act on the press.

## Props

Takes any HTML attributes for the element it renders.

- `interactive`: renders a `<button>` that tints on hover and ripples when pressed. Off (the default), it renders a `<div>` that only presents, and takes no click or pointer handlers: `onClick` and the rest are accepted only with `interactive`.
- `isDisabled`: fades the text to the disabled content opacity. An interactive row's button is disabled outright; a presenting row is marked `aria-disabled`.
- `leading`: content before the headline, such as an Avatar, an icon or a checkbox.
- `supporting`: a second line under the headline, in the muted role.
- `overline`: a label-small line above the headline, in the same muted role.
- `trailing`: content after the headline, such as an amount or a control.

## Example

```jsx
const { Card, ListItem, Avatar } = window.KansoLabsKansoUi
<Card padding="none" variant="outlined">
  <ListItem
    interactive
    leading={<Avatar name="Ada Lovelace" size="md" />}
    supporting="Supporting line"
  >
    Headline
  </ListItem>
</Card>
```

Spec: https://m3.material.io/components/lists/specs
