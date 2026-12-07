# Separator

A 1px rule between items, horizontal or vertical, in Kanso's `divider` hairline; or, given a `label`, Kanso's now line.

It is Kanso's divider in the three forms of the Material Design divider page: full width, inset by 16px at the leading end, where Kanso's inset list starts its rows, and middle-inset by 16px at both ends. The insets follow the writing direction and work on a vertical rule too. With a `label` it draws the now line instead: the label in an `accent` pill under `on-accent`, then a 2px `accent` rule across the rest of the row. Under forced colours the pill and the rule keep a `CanvasText` border.

## When to use

- To divide rows in a list or a stack, or items in a row, where spacing alone does not separate them enough.
- `inset="start"` between list rows, so the rule lines up with their text rather than the container's edge.
- Inside a `Menu` or `Toolbar`, where it joins the collection or turns across the toolbar's direction through React Aria's context.
- `DisclosureGroup` draws its own rules between sections, so a separator is not needed there, and a `List` draws a hairline above every row after the first.
- With `label`, to mark the current time in a list ordered by time, between the last entry before it and the first after it, once per list.

## What you provide

- Nothing but a place to sit. A horizontal rule spans its container. A vertical rule has no length of its own: it takes the height of its flex or grid parent, so put it in a row.

## Props

Extends React Aria's `Separator`.

- `orientation`: `'horizontal' | 'vertical'` — which way the rule runs. Horizontal renders an `<hr>`; vertical a `<div>` with the separator role and `aria-orientation="vertical"`. Defaults to what a surrounding container asks for (a `Toolbar` asks for the rule across its direction), and to horizontal elsewhere.
- `inset`: `'none' | 'start' | 'both'` — `start` holds the rule 16px off the leading end (the page's inset divider), `both` off each end (its middle-inset divider). Default `'none'`.
- `label`: draws the now line in place of the hairline, such as `<>Now · <time>14:32</time></>`. A screen reader reads the label in its place and is not told of a separator. Horizontal only, and never decorative, since the label is what it says.
- `decorative`: `boolean`, default `false` — takes the rule out of the accessibility tree, for a divider between things that already say where each starts, such as the sections of a `DisclosureGroup`. It draws the same either way.
- `elementType` picks a different element; `className`, `style` and `ref` land on the rule.

## Example

```jsx
const { Separator, Stack, Text } = window.KansoLabsKansoUi

<Stack gap="none">
  <Text variant="bodyMedium">First item</Text>
  <Separator inset="start" />
  <Text variant="bodyMedium">Second item</Text>
</Stack>

<Separator label={<>Now · <time>14:32</time></>} />

<Stack direction="row" gap="md" align="center">
  <Text variant="labelLarge">First</Text>
  <Separator orientation="vertical" />
  <Text variant="labelLarge">Second</Text>
</Stack>
```

Spec: https://m3.material.io/components/divider/specs, drawn as Kanso's divider, with its now line.
