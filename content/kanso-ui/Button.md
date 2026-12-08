# Button

Kanso's button: a labelled pill at six emphasis levels and three heights, which can also act as a link or a toggle.

It draws Kanso's colours, type, focus ring and shadows on Material Design's expressive form: the scale, the pressed shape morph and the motion. Hover, keyboard focus and a press lay the label's colour over the container at 8%, 10% and 12%, and nothing lifts on hover. Focus is Kanso's ring, 2px in the `focus-ring` role, 2px outside, so a page in a product's colours rings its buttons in the product's accent. Under forced colours a button with a container is drawn as a 1px rule, so it keeps a visible edge. Its colours, shadow and corner ease between states, and move at once for a reader who asks for reduced motion.

## When to use

- `filled`, the ink button, for the strong action in a view: submit a form, confirm a dialog.
- `accent` for the one highlighted action a screen exists for, in the product's colour; with no product colour it draws in ink. Keep it to one per screen.
- `tonal`, `outlined` or `text` for the actions beside it, and `critical` for destructive actions only.
- With `href`, for a navigation that should look like a button; it renders an `<a>`. For a link inside running text, use `Link`.
- With `isSelected`, `defaultSelected` or `onChange`, for an on/off state; it reports it through `aria-pressed`.
- Reach for `IconButton` when the control is an icon alone, `Fab` for a screen's primary action, `SplitButton` for an action with a menu of alternatives, and `ButtonGroup` or `SegmentedControl` for a set.
- With `unavailableReason`, for an action that cannot be taken for now and should say why in words, such as "Needs a connection" while offline. Kanso asks for the reason beside a control that does not work; `unavailableReason` draws it on the button, where `isDisabled` greys it out and gives none.

## What you provide

- `children`: the label, in sentence case, naming the outcome (`Save changes`).
- An optional `icon` before the label, drawn `1em` square in `currentColor` so it takes the size's icon size and the label's colour.
- Any `aria-*` prop is forwarded to the element.

## Props

Extends React Aria's `Button` (its `ToggleButton` for a toggle, its `Link` given `href`), so `onPress`, `isDisabled`, `type` and the form props work as there.

- `variant`: `'filled' | 'accent' | 'tonal' | 'outlined' | 'text' | 'critical' | 'elevated'`, default `'filled'`.
  - `filled`: `on-ink` on `ink`, the strong action.
  - `accent`: `on-accent` on `accent`, the one highlighted action.
  - `tonal`: `ink` on `container`.
  - `outlined`: `ink` inside a 1px `outline` edge.
  - `text`: an `accent` label with no container.
  - `critical`: `on-critical` on `critical`, for destructive actions.
  - `elevated` is deprecated, since Kanso draws no raised button: it draws an `ink` label on `kanso-surface` at `shadow-kanso-1`. Use `tonal` or `outlined`.
- `size`: `'xs' | 'md' | 'lg'`, default `'md'`. Heights 32, 40 and 56px, padded 16, 20 and 32px a side, in `t-label-strong` (14px at `xs`, 15px at `md`) and `t-body-strong` at `lg`. `xl` and `xxl` are deprecated: they draw at `lg`, with a warning in development.
- `shape`: `'round' | 'square'`, default `'round'`. `round` rests at half the container's height, the pill; `square` at 12px, or 16px at `lg`. Either tightens while pressed, and a toggle trades one for the other once selected.
- `icon`: a node before the label, 20px at `xs` and `md`, 24px at `lg`.
- `href`, `rel`, `target`: render the button as a link with the same look. A link is never a toggle and never pending.
- `isSelected` / `defaultSelected` / `onChange`: make it a toggle. `filled`, `tonal`, `outlined` and the deprecated `elevated` take one. A selected toggle shows its state in two ways: `filled` rests on `container` and fills `ink`; `outlined` turns its edge `ink` around a `container` fill; `tonal` lifts to `kanso-surface` inside an `ink` edge. Its label turns bold, held at the bold width so nothing moves, and its corner trades round for square.
- `isPending`: shows Kanso's 24px spinner in place of the label at every size, keeping the width, marks the button `aria-busy` and shows the progress cursor; a press does nothing until it clears. `pendingLabel` names the ring for screen readers (default "Loading" in English).
- `unavailableReason`: `string`, a reason the action cannot be taken for now. The button stays in the tab order, `aria-disabled="true"` rather than `disabled`, and takes no press: Enter, Space, a click, `onPress` and `onClick` do nothing, a trigger inside a `Dialog`, `Menu` or `Popover` opens nothing, and a submit button submits no form, from a click or from Enter in a field. A link loses its `href`. It draws the same for every variant: no fill and no state layers, a 1px dashed `outline` edge taken out of the padding so the size holds, the label and icon in `ink-muted`, and `cursor: not-allowed`; under forced colours the dashes stay, in `GrayText`. The reason follows the label, joined by the locale's mark (" · " in English), and is the button's description rather than part of its name, so a screen reader reads "Search, button, Needs a connection". It cannot be combined with `isDisabled`, `isPending` or a toggle's props; pass `undefined` while the action is available. Inside a selecting `ButtonGroup` the button is disabled instead, and still draws the reason.
- `isDisabled`: one look for every variant, `ink` at 12% behind a label at 38%, with no edge, layer or shadow.
- `disableRipple`: turns off the press ripple; the press then draws its layer flat at the same 12%.

## Example

```jsx
const { Button } = window.KansoLabsKansoUi

<Button variant="accent" onPress={save}>Save changes</Button>
<Button variant="outlined" size="lg" icon={<PlusIcon />}>Label</Button>
<Button variant="tonal" defaultSelected>Label</Button>
<Button icon={<CloudOffIcon />} unavailableReason={offline ? 'Needs a connection' : undefined}>Search</Button>
```

Spec: https://m3.material.io/components/buttons/specs, in Kanso's colours, type and metrics.
