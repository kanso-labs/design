# IconButton

A button that is an icon alone, at four styles and five heights, which can also act as a link or a toggle.

It follows the Material Design icon buttons page: its colour pairs, its sizes and the shape morph from a circle to a rounded square while pressed or once a toggle is chosen. One departure: the outlined border thickens with the size at Button's widths, so an icon button and a button of the same height sit side by side with the same rule. Its container, icon and rule colours and its corner ease between states over the short motion duration, and move at once for a reader who asks for reduced motion.

## When to use

- For a compact, frequent action whose icon is widely understood, in a toolbar, an app bar or a row of controls.
- As a toggle, with `isSelected`, `defaultSelected` or `onChange`, for a two-state action such as starring an item.
- Reach for `Button` when the action needs words, `Fab` for a screen's primary action, and `Toolbar` or `ButtonGroup` to hold several together.

## What you provide

- `children`: the icon, drawn `1em` square in `currentColor`, so it follows the size's icon size and the variant's colour.
- `aria-label`, required: an icon has no name of its own. Pass `undefined` only inside a React Aria component that names the button itself.
- Any other `aria-*` prop is forwarded to the element.

## Props

Extends React Aria's `Button` (its `ToggleButton` for a toggle, its `Link` given `href`), so `onPress`, `isDisabled` and the form props work as there.

- `variant`: `'standard' | 'outlined' | 'tonal' | 'filled'`, default `'standard'`. `standard` is transparent and tints what it sits on; `outlined` is transparent with a rule; `filled` and `tonal` carry a container.
- `size`: `'xs' | 'md' | 'lg' | 'xl' | 'xxl'`, default `'md'`. 32, 40, 56, 96 and 136px, the same heights as `Button`; the icon is 20, 24, 24, 32 and 40px.
- `href`, `rel`, `target`: render it as a link with the same look.
- `isSelected` / `defaultSelected` / `onChange`: make it a toggle, drawn in the spec's second pair of colours for its variant. A filled toggle rests on a surface container and takes primary once chosen.
- `isPending`: replaces the icon with a progress ring, marks the button `aria-busy` and shows the progress cursor; a press does nothing until it clears. `pendingLabel` names the ring (default "Loading" in English).
- `disableRipple`: turns off the press ripple; the state layers stay.
- `render`: React Aria's function form, which must return the element it would have rendered.

## Example

```jsx
const { IconButton } = window.KansoLabsKansoUi

<IconButton aria-label="Add" variant="tonal" onPress={add}>
  <PlusIcon />
</IconButton>

<IconButton aria-label="Star" variant="filled" defaultSelected>
  <StarIcon />
</IconButton>
```

Spec: https://m3.material.io/components/icon-buttons/specs
