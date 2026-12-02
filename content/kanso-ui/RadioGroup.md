# RadioGroup

A labelled set of radio buttons with one selected value between them.

It follows the Material Design radio button: a 20dp ring inside a 40dp state
layer and a 48dp target, with a 10dp dot in primary once selected. The page
draws no error state for the button itself, so an invalid group says so
through its label and message while the buttons keep their colours.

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
- `orientation`: `'vertical'` (default) stacks the buttons; `'horizontal'` lays
  them along a line that wraps.
- `description`: a hint under the group. Replaced by `error` when there is one.
- `error`: the problem with the current selection; puts the group in its error
  state and sets `aria-invalid`.
- `isDisabled`, `isReadOnly`, `isRequired`: reach every button from here.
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

Spec: https://m3.material.io/components/radio-button/specs
