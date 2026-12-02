# Checkbox

A checkbox with its label, and optionally a description or an error under it.

It follows the Material Design checkbox: an 18dp box with a 2dp corner inside a
40dp state layer and a 48dp target, filled with primary once selected or
indeterminate, and drawn in the error pair while invalid.

## When to use

- One option a person turns on or off as part of a form they submit, such as
  accepting terms.
- A box that stands for a partly selected set, with `isIndeterminate`.
- Several related options sharing one value: put the checkboxes in a
  `CheckboxGroup`.
- A setting that takes effect the moment it is flipped: use `Switch`.
- One choice out of several: use `RadioGroup`.

## What you provide

- `children`: the label beside the box. A checkbox labelled some other way,
  such as by its row, leaves it out and passes `aria-label` instead.
- A link or button inside the label acts on its own, as in a native label; a
  press anywhere else in the label toggles the box.

## Props

Extends React Aria's `CheckboxField` props.

- `isSelected` with `onChange` to control it, or `defaultSelected` to let it
  keep its own state.
- `isIndeterminate`: draws the dash instead of the check.
- `description`: a hint under the label. Replaced by `error` when there is one.
- `error`: the problem with the current value, in words. Its presence puts the
  checkbox in its error state: the message, the error colours and
  `aria-invalid`.
- `isDisabled`, `isReadOnly`.
- `isRequired`: ends the label in an asterisk. Inside a `CheckboxGroup` the
  group's label carries it instead.
- `value`: the entry it stands for inside a `CheckboxGroup`, which then owns
  the selection.
- `className` and `style` land on the field as a whole.

## Example

```jsx
const { Checkbox } = window.KansoLabsKansoUi

<Checkbox defaultSelected description="Supporting line">
  Label
</Checkbox>
```

Spec: https://m3.material.io/components/checkbox/specs
