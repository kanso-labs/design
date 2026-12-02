# Switch

A switch that turns a setting on or off, with its label and optionally a
description or an error under it.

It follows the Material Design switch: a 52 by 32dp track with a full corner and
a handle that is 16dp off, 24dp on and 28dp while pressed. The handle follows a
pointer drag across the track and settles on whichever side of the middle it is
released.

## When to use

- A setting that takes effect the moment it is flipped.
- An option that only applies once a form is submitted: use `Checkbox`.
- A choice between more than two states: use `RadioGroup` or a
  `SegmentedButton`.

## What you provide

- `children`: the label beside the switch. A switch labelled some other way
  passes `aria-label` or `aria-labelledby` instead; one of the three is
  required.
- A link or button in the label acts on its own; a press anywhere else in the
  label flips the switch.

## Props

Extends React Aria's `SwitchField` props.

- `isSelected` with `onChange` to control it, or `defaultSelected` to let it
  keep its own state.
- `icon`: the icon in the handle while the switch is on: `true` for the check,
  or a node to draw in its place, at 16px in the handle's icon colour (give it
  `1em` square in `currentColor`). Default `false`.
- `unselectedIcon`: the same while the switch is off: `true` for the cross, or
  a node. Given with `icon`, the off handle grows to the on handle's 24dp.
- `description`: a hint under the label. Replaced by `error` when there is one.
- `error`: the problem with the current value; its presence shows the message,
  draws the track in the error colours, and sets `aria-invalid`.
- `isDisabled`, `isReadOnly`.
- `className` and `style` land on the field as a whole.

## Example

```jsx
const { Switch } = window.KansoLabsKansoUi

<Switch defaultSelected icon description="Supporting line">
  Label
</Switch>
```

Spec: https://m3.material.io/components/switch/specs
