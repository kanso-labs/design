# Card

A surface that holds related content, separated from the page by a shadow, a darker fill or a border.

It follows the Material Design cards page: a 12dp corner, 16dp of padding, and the page's disabled state for each variant. `interactive` and `render` are separate choices — one makes the card pressable, the other decides which element it is.

## When to use

- To group a headline, supporting text, media or actions that belong together.
- As the container for a bordered list: an outlined card with `padding="none"` and a `Separator` between rows.
- Make it `interactive` when the whole card is the thing you press. Leave it static when it only holds content, including its own buttons — reach for `Button` inside it instead.
- For a card that navigates, pass an anchor through `render` so it is a real link rather than a button with a click handler.

## What you provide

- `children`: whatever the card shows. The card has no slots of its own.
- A container with a width: the card fills whatever it is given.

## Props

- `variant`: `'elevated' | 'filled' | 'outlined'` — `elevated` (default) casts a shadow, `filled` sits on a darker surface, `outlined` draws a border.
- `padding`: `'default' | 'none'` — `none` drops the card's own padding so rows and rules can run to its edges.
- `interactive`: `boolean` — makes the card pressable: it ripples, lifts on hover and takes a focus ring. Its state layer and lift ease over the short motion duration, and move at once for a reader who asks for reduced motion. Renders a `<button>` unless `render` says otherwise. Default `false`.
- `isDisabled`: `boolean` — turns an interactive card off: it fades, stops reacting and takes no press. A link card loses its `href` and focus. No effect on a static card.
- `render`: an element such as `<a href="…" />`, or a function returning one — replaces the default `<div>` (or `<button>` when interactive).
- Any attribute a `<div>` accepts, plus `className`, `style` and `ref`, which land on the card itself.

## Example

```jsx
const { Card, Stack, Text } = window.KansoLabsKansoUi

<Card variant="outlined">
  <Stack gap="xs">
    <Text variant="titleMedium">Headline</Text>
    <Text tone="muted" variant="bodySmall">Supporting line</Text>
  </Stack>
</Card>

<Card interactive render={<a href="/details" />}>
  <Text variant="titleMedium">Headline</Text>
</Card>
```

Spec: https://m3.material.io/components/cards/specs
