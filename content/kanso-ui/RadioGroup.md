# RadioGroup

A labelled set of radio buttons with one selected value between them.

It is Kanso's radio in Material Design's state layer and motion: a 20px circle
with a 2px `outline` ring on `kanso-surface`. Chosen, the ring turns `ink` and
a 10px `ink` dot scales into its centre, told by the dot rather than a hue.
The group's label is Kanso's legend, `t-label` in `ink-muted`, and each
option's is `t-body` in `ink`. Hover, keyboard focus and a press lay `ink` at
8%, 10% and 12% in a 40px layer round the ring, inside a 48px target, and focus
is Kanso's ring, 2px of `focus-ring` 2px outside the circle. Kanso draws no
error on the radio itself, so an invalid group says so through its legend and
message while the radios keep their colours.

## When to use

- Exactly one choice out of a few options that are all worth showing at once.
- Any number of choices: use `CheckboxGroup`.
- Many options, or little room: use `Select`.
- A compact set of choices among filters: consider `ChipGroup` with
  `selectionMode="single"`.

## What you provide

- `label` (required): what the group is for.
- `children`: one `Radio` per option, each with a `value`. A `Radio` outside a
  group has no state to belong to.

## Props

`RadioGroup` extends React Aria's `RadioGroup` props.

- `value` with `onChange` to control the selection, or `defaultValue` to let
  the group keep its own.
- The radios stack, as Kanso has them, so long labels wrap cleanly.
  `orientation="horizontal"` is deprecated: it still lays them along a line,
  with a warning in development. For a short set of choices in one row, use a
  `SegmentedControl`.
- `description`: a hint under the group. Replaced by `error` when there is one.
- `error`: the problem with the current selection; puts the group in its error
  state and sets `aria-invalid`.
- `isDisabled`, `isReadOnly`, `isRequired`: reach every button from here.
  Disabled, the ring, the dot and the label drop to `ink` at 38%; give the
  reason in `description`.
- `className` and `style` land on the group as a whole.

Arrow keys move the selection between the buttons.

## Parts

- `Radio` (also `K.Radio`): one option. `value` names the entry it stands for,
  `children` is its label (or pass `aria-label`), and `description` is a hint
  under the label, read with the button. Extends React Aria's `RadioField`
  props, so `isDisabled` works per option.

## Example

```jsx
const { RadioGroup, Radio } = window.KansoLabsKansoUi

<RadioGroup label="Label" defaultValue="first">
  <Radio value="first">First item</Radio>
  <Radio value="second" description="Supporting line">Second item</Radio>
  <Radio value="third">Third item</Radio>
</RadioGroup>
```

Spec: https://m3.material.io/components/radio-button/specs, in Kanso's colours, type and metrics.
