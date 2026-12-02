# Meter

How full something is, on a scale it names: storage used, space left, a rating out of five.

It is Material Design's linear progress indicator drawn for a measurement rather than a task: the same active indicator, track and stop indicator at 4dp, with the label row above. Two things differ: it carries the `meter` role, so a screen reader announces it as a level rather than as progress, and `tone` can say whether the value is good or bad.

## When to use

- To show a measured level that always has a value.
- For how far along a task is, or work of unknown length, use `ProgressIndicator`: a meter has no indeterminate state.

## What you provide

- A name: `label`, shown above the line, or `aria-label` when the surroundings already name it.
- `value` between `minValue` and `maxValue` (0 and 100 by default).

## Props

Extends React Aria's `Meter` (`value`, `minValue`, `maxValue`, `formatOptions`, `valueLabel`).

- `label`: `ReactNode` — what is being measured, shown above the line and read as its name.
- `showValue`: `boolean`, default `true` — shows the formatted value beside the label. A meter is the number, so it shows by default.
- `tone`: `'primary' | 'positive' | 'negative'`, default `'primary'` — `primary` states without ranking; `positive` and `negative` recolour the active indicator and the stop, and leave the track as it is so a column of meters still reads as one scale. The call site decides which tone a value deserves.
- `formatOptions`: `Intl.NumberFormat` options that make the figure read as a percentage, a unit or a plain count, in the page's locale.

A long label with nowhere to break wraps inside itself, and the value keeps its place at the end of the line. `className` and `style` land on the meter as a whole.

## Example

```jsx
const { Meter } = window.KansoLabsKansoUi

<Meter label="Label" value={40} />
<Meter label="Label" value={94} tone="negative" />
<Meter
  label="Label"
  value={318}
  maxValue={512}
  formatOptions={{ style: 'unit', unit: 'gigabyte', notation: 'compact' }}
/>
```

Spec: https://m3.material.io/components/progress-indicators/specs (the linear indicator)
