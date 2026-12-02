# Chip

A compact pill that is either a filter that toggles on and off, or an action.

It draws four of the Material Design chips: the filter chip (the default), the
dropdown filter chip, and the assist and suggestion chips. The fourth, the input chip, is the removable
chip a `ChipGroup` draws.

## When to use

- `variant="filter"` (default): one option a person turns on or off, such as a
  filter on a list.
- `variant="dropdown"`: a filter that opens a menu of choices. Place it
  directly inside a `Menu`, beside its `Menu.Content`, as an overlay's button
  is; it is announced as a menu button rather than a toggle.
- `variant="assist"`: an action the chip's context suggests.
- `variant="suggestion"`: an action the product generates.
- A set of chips sharing one value, with keyboard movement between them,
  single or multiple selection, or removal: use `ChipGroup`.
- A primary or standalone action: use `Button`.

## What you provide

- `children` (required): the chip's label. A chip with none is an empty button
  to a screen reader.
- For a set where only one may be selected, control each chip's `isSelected`
  yourself; a chip has no notion of its neighbours.

## Props

A filter chip extends React Aria's `ToggleButton` props; a dropdown, assist or
suggestion chip extends React Aria's `Button` props.

- `variant`: `'filter' | 'dropdown' | 'assist' | 'suggestion'`.
- `isSelected` with `onChange`, or `defaultSelected` (filter only). A selected
  filter chip takes the secondary container and a check, and is announced
  through `aria-pressed`.
- `isSelected` on a dropdown chip draws it selected, for a menu that holds a
  choice; name the choice in the label.
- `trailingIcon` (filter and dropdown): an icon after the label, in the same
  18dp slot and the chip's content role. An arrow there says the chip opens a
  menu. It stays while the chip is selected.
- `onPress` (assist and suggestion): what the action does. They are never
  selected.
- `icon`: an icon before the label, in the 18dp slot and the primary role. On a
  filter chip the check takes its place while selected, so the width holds.
  An icon drawn in `em` takes its size from the slot.
- `elevated`: raises the chip on a container of its own at elevation 1, in
  place of the outline. Default `false`.
- `isDisabled`.

A label with no room ends in an ellipsis, and its full text shows on hover.

## Example

```jsx
const { Chip } = window.KansoLabsKansoUi

<Chip defaultSelected>First filter</Chip>
<Chip variant="assist" icon={icon} onPress={run}>Label</Chip>
<Chip variant="suggestion">Label</Chip>
```

Spec: https://m3.material.io/components/chips/specs
