# Slider

A slider for one value, or for a range when the value is a pair.

It follows the Material Design slider: a track split into an active part in
primary and an inactive part in secondary container, with a 4dp-wide handle and
6dp of space either side of it. While a handle is dragged or has keyboard
focus, a value indicator above it shows what the slider announces.

## When to use

- Picking a value, or a range, along a continuous or stepped scale where the
  position matters more than the exact number.
- Typing an exact number: use `NumberField`.
- A handful of named choices: use `RadioGroup` or `Select`.

## What you provide

- `label`: what the slider sets. A slider labelled some other way leaves it out
  and passes `aria-label` instead.
- For a range, a pair as `value` or `defaultValue`, and `thumbLabels` to name
  each handle.

## Props

Extends React Aria's `Slider` props.

- `value` with `onChange` to control it, or `defaultValue` to let it keep its
  own. `minValue`, `maxValue` and `step` shape it; `formatOptions` says how it
  reads.
- `size`: `'xs' | 'sm' | 'md' | 'lg' | 'xl'`, by track thickness: 16dp, 24dp,
  40dp, 56dp and 96dp, with the handle 44dp long up to `sm` and 52dp, 68dp and
  108dp past it. Default `'xs'`.
- `showStops`: a 4dp stop at every step, so the reader sees where the handle
  can land. Meant for a slider with a handful of steps. Default `false`.
- `icon`: the inset icon at the start of the active part, from `md` up. Drawn
  for a single handle, and only while the active part has room for it.
- `orientation`: `'horizontal'` (default) or `'vertical'`. A vertical slider is
  240px tall until `style` says otherwise.
- `thumbLabels`: a name for each handle of a range slider, in order.
- `isDisabled`.
- `className` and `style` land on the slider as a whole.

Arrow keys move a handle by a step, Page Up and Page Down by ten, Home and End
to the ends.

## Example

```jsx
const { Slider } = window.KansoLabsKansoUi

<Slider label="Label" defaultValue={40} />
<Slider label="Label" defaultValue={[20, 60]} thumbLabels={['Start', 'End']} />
<Slider label="In steps of ten" defaultValue={40} step={10} showStops />
```

Spec: https://m3.material.io/components/sliders/specs
