# Switch

A switch that turns a setting on or off, with its label and optionally a
description or an error under it.

It is Kanso's switch with Material Design's expressive thumb: a 52 by 32px pill
track with a 2px edge. Off, the track is `surface-sunken` inside an `outline`
edge, with a 16px `outline` thumb at its start; on, it fills with `ink` and the
thumb grows to 22px of `on-ink` at its end, so the state shows in shape and fill
rather than hue. Pressed, the thumb grows to 28px and follows a pointer drag,
settling on whichever side of the middle it is released. The thumb slides on
Kanso's spring and the track fills on the standard curve, both at once for a
reader who asks for reduced motion. Hover, keyboard focus and a press lay `ink`
at 8%, 10% and 12% round the thumb, which turns `ink-muted` on an off switch
meanwhile so it stays visible, and focus is Kanso's ring round the track. The
gap to the label is 12px.

## When to use

- A setting that takes effect the moment it is flipped.
- An option that only applies once a form is submitted: use `Checkbox`.
- A choice between more than two states: use `RadioGroup` or a
  `SegmentedControl`.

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
- `icon`: the icon in the thumb while the switch is on: `true` for the check,
  or a node to draw in its place, at 16px in `ink` (give it `1em` square in
  `currentColor`). Default `false`.
- `unselectedIcon`: the same while the switch is off: `true` for the cross, or
  a node, in `surface-sunken`. The off thumb grows to the on thumb's 22px to
  hold it.
- `description`: a hint under the label. Replaced by `error` when there is one.
- `error`: the problem with the current value; its presence shows the message,
  draws the edge in `critical`, and the thumb too while off, and sets
  `aria-invalid`. On, the track keeps its ink fill.
- `isDisabled`, `isReadOnly`. Disabled, the track empties and its edge and the
  thumb drop to `ink` at 38%; give the reason in `description`.
- `className` and `style` land on the field as a whole.

## Example

```jsx
const { Switch } = window.KansoLabsKansoUi

<Switch defaultSelected icon description="Supporting line">
  Label
</Switch>
```

Spec: https://m3.material.io/components/switch/specs, in Kanso's colours and metrics.
