# Button

A labelled button at five emphasis levels and five heights, which can also act as a link or a toggle.

It follows the Material Design buttons page, including its newer colour pairs and the pressed shape morph. Under forced colours a button with a container is drawn as a 1px rule, so it keeps a visible edge. Its container, label and rule colours, its shadow and its corner ease between states over the short motion duration, and move at once for a reader who asks for reduced motion.

## When to use

- For an action a person takes on the page: submit a form, confirm a dialog, open a flow.
- With `href`, for a navigation that should look like a button; it renders an `<a>`. For a link inside running text, use `Link`.
- With `isSelected`, `defaultSelected` or `onChange`, for an on/off state; it reports it through `aria-pressed`.
- Reach for `IconButton` when the control is an icon alone, `Fab` for a screen's primary action, `SplitButton` for an action with a menu of alternatives, and `ButtonGroup` or `SegmentedButton` for a set.

## What you provide

- `children`: the label, in sentence case, naming the outcome (`Save changes`).
- An optional `icon` before the label, drawn `1em` square in `currentColor` so it takes the size's icon size and the label's colour.
- Any `aria-*` prop is forwarded to the element.

## Props

Extends React Aria's `Button` (its `ToggleButton` for a toggle, its `Link` given `href`), so `onPress`, `isDisabled`, `type` and the form props work as there.

- `variant`: `'filled' | 'tonal' | 'elevated' | 'outlined' | 'text'`, default `'filled'`. `filled` and `tonal` carry a container; `outlined` and `text` sit on the page; `elevated` sits on a low surface with a shadow, for a busy background.
- `size`: `'xs' | 'md' | 'lg' | 'xl' | 'xxl'`, default `'md'`. Heights 32, 40, 56, 96 and 136px: the spec's XS, S, M, L and XL, each with its own padding and type role.
- `shape`: `'round' | 'square'`, default `'round'`. `round` rests at half the container's height, which is the pill for a label on one line; `square` at the size's rounded rectangle. Either tightens while pressed, and a toggle trades one for the other once selected.
- `icon`: a node before the label, 20px at `xs` and `md`, 24px at `lg`, 32px at `xl`, 40px at `xxl`.
- `href`, `rel`, `target`: render the button as a link with the same look. A link is never a toggle and never pending.
- `isSelected` / `defaultSelected` / `onChange`: make it a toggle. Any variant but `text`, which the spec gives no selected colours.
- `isPending`: shows a progress ring in place of the label, keeping the width, marks the button `aria-busy` and shows the progress cursor; a press does nothing until it clears. `pendingLabel` names the ring for screen readers (default "Loading" in English).
- `disableRipple`: turns off the press ripple; the hover and pressed layers stay.

## Example

```jsx
const { Button } = window.KansoLabsKansoUi

<Button variant="filled" onPress={save}>Save changes</Button>
<Button variant="outlined" size="lg" icon={<PlusIcon />}>Label</Button>
<Button variant="tonal" defaultSelected>Label</Button>
```

Spec: https://m3.material.io/components/buttons/specs
