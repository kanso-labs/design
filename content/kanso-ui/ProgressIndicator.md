# ProgressIndicator

Progress through a task, drawn as a line or a ring, with a known value or as indeterminate work.

It follows Material Design's progress indicators page: an active indicator in primary over a secondary container track, a stop indicator at the end of the line, 4dp thick with a 4dp gap, in the page's flat and wavy shapes. The indeterminate motion is Material's own; under reduced motion it slows rather than stopping, and a wavy indicator is drawn flat.

## When to use

- To show how far along a task is: an upload, an import, a step of a flow.
- `isIndeterminate` for work whose length is not known.
- For how full something is on a scale (storage used, a rating), use `Meter`. For a wait of a few seconds whose length is not worth showing, `LoadingIndicator` takes the place of an indeterminate ring.

## What you provide

- A name: `label`, shown above the line, or `aria-label` when the surroundings already say what the work is.
- `value` between `minValue` and `maxValue`, or `isIndeterminate` with no value.

## Props

Extends React Aria's `ProgressBar` (`value`, `minValue`, `maxValue`, `isIndeterminate`, `formatOptions`, `valueLabel`).

- `variant`: `'linear' | 'circular'`, default `'linear'` — the line fills the width it is given; the ring is 40dp across.
- `shape`: `'flat' | 'wavy'`, default `'flat'` — `wavy` draws the active indicator as a wave and leaves the track flat. The wave lies flat near either end of a determinate value, and the wavy ring is 48dp across.
- `tone`: `'primary' | 'inherit'`, default `'primary'` — `inherit` takes the colour around it, with the track at a quarter of it, for an indicator inside something that already has a colour, such as a filled button.
- `label`: `ReactNode` — what the work is, shown above the line and read as its name.
- `showValue`: `boolean`, default `false` — shows the formatted value beside the label. Ignored while indeterminate.
- `buffer`: `number` — how far the work is loaded ahead of the value, on the same scale. The track is solid up to it and dotted beyond. Ignored while indeterminate.
- `diameter`: CSS length, default `'40px'` (`'48px'` wavy) — how wide the ring is drawn. Everything inside scales with it, so `1em` matches the type around it. Ignored by the line.
- `formatOptions`: how the value reads, in the page's locale.

`className` and `style` land on the indicator as a whole.

## Example

```jsx
const { ProgressIndicator } = window.KansoLabsKansoUi

<ProgressIndicator label="Label" value={40} showValue />
<ProgressIndicator label="Label" value={30} buffer={70} />
<ProgressIndicator aria-label="Label" isIndeterminate variant="circular" />
<ProgressIndicator label="Label" value={40} shape="wavy" />
```

Spec: https://m3.material.io/components/progress-indicators/specs
