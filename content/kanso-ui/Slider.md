# Slider

A slider for one value, or for a range when the value is a pair.

It is Kanso's slider. A head row holds the label, Kanso's legend, and the
value, always shown at its end in the mono face. Below it, a 6px track in a
48px row: `accent` up to the thumb, `container` after it. The fill is the one
place the selection family lets a product's accent in. The thumb is a 24px
`ink` circle in a 3px `kanso-surface` ring that grows to 28px while dragged,
with `ink` halos for hover, focus and a press, and focus is Kanso's ring.
Stops, ranges and the vertical form are Material Design's, kept.

## When to use

- Picking a value, or a range, along a continuous or stepped scale where the
  position matters more than the exact number.
- Typing an exact number: use `NumberField`.
- A handful of named choices: use `RadioGroup` or `Select`.

## What you provide

- `label`: what the slider sets. A slider labelled some other way leaves it out
  and passes `aria-label` instead.
- For a range, a pair as `value` or `defaultValue`, and `thumbLabels` to name
  each thumb.

## Props

Extends React Aria's `Slider` props.

- `value` with `onChange` to control it, or `defaultValue` to let it keep its
  own. `minValue`, `maxValue` and `step` shape it; `formatOptions` says how it
  reads.
- `showStops`: a 4px stop at every step, so the reader sees where the thumb
  can land. Meant for a slider with a handful of steps. Default `false`.
- `size`: `'xs'`, the one size. `sm`, `md`, `lg` and `xl` are deprecated: each
  draws `xs`, with a warning in development.
- `icon`: deprecated. Kanso's 6px track has no room for it, so it is not drawn;
  name what the slider sets in `label`.
- `orientation`: `'horizontal'` (default) or `'vertical'`. A vertical slider is
  240px tall until `style` says otherwise.
- `thumbLabels`: a name for each thumb of a range slider, in order.
- `isDisabled`: the fill, the thumb and the value take Kanso's disabled ink.
- `className` and `style` land on the slider as a whole.

Arrow keys move a thumb by a step, Page Up and Page Down by ten, Home and End
to the ends.

## Example

```jsx
const { Slider } = window.KansoLabsKansoUi

<Slider label="Label" defaultValue={40} />
<Slider label="Label" defaultValue={[20, 60]} thumbLabels={['Start', 'End']} />
<Slider label="In steps of ten" defaultValue={40} step={10} showStops />
```

Spec: https://m3.material.io/components/sliders/specs, in Kanso's colours and metrics.
