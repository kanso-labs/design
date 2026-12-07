# Chip

A compact pill that is either a filter that toggles on and off, or an action.

It is Kanso's chip: a 32px pill with a 1px `outline` edge, its label in `ink`.
Selected, it fills with `ink`, its label turns `on-ink` and a check comes
before it; a selectable chip holds the check's room as padding while
unselected, so it keeps its width once selected. Kanso draws every chip
outlined, with no shadow. Hover, keyboard focus and a press lay `ink` at 8%,
10% and 12%, a press ripples, and focus is Kanso's ring. It draws two of
Kanso's three chips, the filter and the assist chip, with Material Design's
dropdown filter chip beside them; the third, the input chip, is the removable
chip a `ChipGroup` draws. Up and down, a chip's target reaches halfway across
the 8px gap between wrapped rows, a 40px target, rather than Kanso's 48px, so
a press just under a chip never lands on the row below.

## When to use

- `variant="filter"` (default): one option a person turns on or off, such as a
  filter on a list.
- `variant="dropdown"`: a filter that opens a menu of choices. Place it
  directly inside a `Menu`, beside its `Menu.Content`, as an overlay's button
  is; it is announced as a menu button rather than a toggle.
- `variant="assist"`: an action the chip's context suggests.
- A set of chips sharing one value, with keyboard movement between them,
  single or multiple selection, or removal: use `ChipGroup`.
- A primary or standalone action: use `Button`.

## What you provide

- `children` (required): the chip's label. A chip with none is an empty button
  to a screen reader.
- For a set where only one may be selected, control each chip's `isSelected`
  yourself; a chip has no notion of its neighbours.

## Props

A filter chip extends React Aria's `ToggleButton` props; a dropdown or assist
chip extends React Aria's `Button` props.

- `variant`: `'filter' | 'dropdown' | 'assist'`. `suggestion` is deprecated:
  it draws the assist chip and warns in development.
- `isSelected` with `onChange`, or `defaultSelected` (filter only). A selected
  filter chip fills `ink` with an `on-ink` label and a check, and is announced
  through `aria-pressed`.
- `isSelected` on a dropdown chip draws it selected, for a menu that holds a
  choice; name the choice in the label.
- `trailingIcon` (filter and dropdown): an icon after the label, in the 18px
  slot and the chip's own colour. An arrow there says the chip opens a menu.
  It stays while the chip is selected.
- `onPress` (assist): what the action does. An assist chip is never selected.
- `icon`: an icon before the label, in the 18px slot and the chip's own
  colour. On a filter chip the check takes its place while selected, so the
  width holds. An icon drawn in `em` takes its size from the slot.
- `elevated`: deprecated. The chip is drawn outlined whatever it says, and
  warns in development.
- `isDisabled`: the edge and label take Kanso's disabled ink.

A label with no room ends in an ellipsis, and its full text shows on hover.

## Example

```jsx
const { Chip } = window.KansoLabsKansoUi

<Chip defaultSelected>First filter</Chip>
<Chip variant="assist" icon={icon} onPress={run}>Label</Chip>
```

Spec: https://m3.material.io/components/chips/specs, in Kanso's colours and metrics.
