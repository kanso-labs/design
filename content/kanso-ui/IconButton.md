# IconButton

Kanso's icon button: a circle holding an icon, at four styles and three heights, which can also act as a link or a toggle.

It draws Kanso's colours and focus ring on Material Design's expressive form: the scale and the morph from a circle to a rounded square while pressed or once a toggle is on. Hover, keyboard focus and a press lay the icon's colour over the container at 8%, 10% and 12%. Focus is Kanso's ring, 2px in the `focus-ring` role, 2px outside. The two sizes under Kanso's 48px touch target reach out to it without moving anything. Its colours and corner ease between states, and move at once for a reader who asks for reduced motion.

## When to use

- For a compact, frequent action whose icon is widely understood, in a toolbar, an app bar or a row of controls.
- As a toggle, with `isSelected`, `defaultSelected` or `onChange`, for a two-state action such as starring an item. Give it a filled glyph for its selected state.
- Inside a `Tooltip` that shows its `aria-label` when the icon's meaning is not plain from its shape. The tooltip is the button's name by default, so the button is not also described by the same words, which a screen reader would read twice; a tooltip that adds something the name does not hold, such as a shortcut, takes `purpose="hint"`.
- Reach for `Button` when the action needs words, `Fab` for a screen's primary action, and `Toolbar` or `ButtonGroup` to hold several together.
- Kanso would rather an unavailable action were left out than disabled.

## What you provide

- `children`: the icon, drawn `1em` square in `currentColor`, so it follows the size's icon size and the variant's colour. A Material Symbols glyph drawn as text fills on its own once a toggle is on; an SVG icon needs a filled version passed while `isSelected`.
- `aria-label`, required: an icon has no name of its own. Pass `undefined` only inside a React Aria component that names the button itself.
- Any other `aria-*` prop is forwarded to the element.

## Props

Extends React Aria's `Button` (its `ToggleButton` for a toggle, its `Link` given `href`), so `onPress`, `isDisabled` and the form props work as there.

- `variant`: `'standard' | 'outlined' | 'tonal' | 'filled'`, default `'standard'`. `standard` is an `ink` icon over nothing; `outlined` is inside a 1px `outline` ring; `tonal` sits on `container`; `filled` is `on-ink` on `ink`.
- `size`: `'xs' | 'md' | 'lg'`, default `'md'`. 32, 40 and 56px, the same heights as `Button`; the icon is 20px at `xs` and 24px above. `xl` and `xxl` are deprecated: they draw at `lg`, with a warning in development.
- `href`, `rel`, `target`: render it as a link with the same look.
- `isSelected` / `defaultSelected` / `onChange`: make it a toggle, which rests at the tighter corner once on. `filled` rests on `container` and fills `ink`; `outlined` turns its ring `ink` around a `container` fill; `tonal` lifts to `kanso-surface` inside an `ink` edge; `standard` keeps no container and turns its icon from `ink-muted` to `ink`, so it needs a second, filled glyph to carry the state.
- `isPending`: replaces the icon with Kanso's 24px spinner, marks the button `aria-busy` and shows the progress cursor; a press does nothing until it clears. `pendingLabel` names the ring (default "Loading" in English).
- `isDisabled`: an `ink` icon at 38% over nothing, and an outlined button's ring at 12%.
- `disableRipple`: turns off the press ripple; the press then draws its layer flat.
- `render`: React Aria's function form, which must return the element it would have rendered.

## Example

```jsx
const { IconButton } = window.KansoLabsKansoUi

<IconButton aria-label="Add" variant="tonal" onPress={add}>
  <PlusIcon />
</IconButton>

<IconButton aria-label="Star" isSelected={isSelected} onChange={setSelected}>
  {isSelected ? <StarFilledIcon /> : <StarIcon />}
</IconButton>
```

Spec: https://m3.material.io/components/icon-buttons/specs, in Kanso's colours and metrics.
