# Card

A surface that holds related content, separated from the page by a shadow or a hairline.

It is Kanso's card on Material Design's cards page: `kanso-surface` with 20px corners and 16px of padding. The default card is lifted by `shadow-1`; the flat card draws a `divider` hairline, or `outline` when it is pressable. A pressable card no longer lifts on hover: it takes Kanso's hover and focus layers, 8% and 10% of `ink`, ripples at its pressed layer, and takes the focus ring. A disabled card fills at 12% of `ink` and fades its content to 38%. `interactive` and `render` are separate choices — one makes the card pressable, the other decides which element it is.

The card sets `--kui-color-ring` to its own fill, so a `Badge` on it rings itself in the card, and draws the badge's `ink` mark even inside a SpotlightCard, whose inverted mark it sets back.

## When to use

- To group a headline, supporting text, media or actions that belong together.
- As the container for a bordered list: an outlined card with `padding="none"` and a `Separator` between rows.
- Make it `interactive` when the whole card is the thing you press. Kanso's page draws a card that is not a control, so prefer a card whose title is a link and whose actions are buttons of their own. Leave it static when it only holds content, including its own buttons — reach for `Button` inside it instead.
- For a card that navigates, pass an anchor through `render` so it is a real link rather than a button with a click handler.

## What you provide

- `children`: whatever the card shows. The card has no slots of its own.
- A container with a width: the card fills whatever it is given.

## Props

- `variant`: `'elevated' | 'outlined'` — `elevated` (default) is Kanso's default card, lifted by `shadow-1`; `outlined` is its flat card, with a 1px hairline in place of the shadow, for a card on `surface` inside a sheet or a dialog. `filled` is deprecated: Kanso has no filled card, so it draws on `surface-sunken` with no shadow and warns in development.
- `padding`: `'default' | 'none'` — `none` drops the card's own padding so rows and rules can run to its edges: Kanso's flush card, holding a short list of rows that draw their own hairlines.
- `interactive`: `boolean` — makes the card pressable: it takes Kanso's hover and focus layers, ripples at its pressed layer, including on Enter or Space, and takes a focus ring. It draws no transitions. Renders a `<button>` unless `render` says otherwise. Default `false`.
- `isDisabled`: `boolean` — turns an interactive card off: its fill turns to Kanso's disabled container and its content fades to 38%, it stops rippling, and it takes no press. A link card loses its `href` and focus. No effect on a static card.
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

Spec: https://m3.material.io/components/cards/specs, in Kanso's colours, corners and layers.
