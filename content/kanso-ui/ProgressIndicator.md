# ProgressIndicator

Progress through a task, drawn as a line or a ring, with a known value or as indeterminate work.

It follows Kanso's progress, on Material Design's progress indicators page. The flat line is Kanso's bar: a 4px `container` track with 2px corners and an `accent` bar from its start, with no stop and no gap; indeterminate, a bar 40% of the track slides across it every 1.4s. The ring is `accent` on `container`, 40px unless `diameter` says otherwise, and an indeterminate ring draws its whole track under the arc, as Kanso's spinner does. `shape="wavy"` and `buffer` keep Material Design's expressive line, its stop, gaps, pill corners and two-bar sweep, in Kanso's colours.

Under reduced motion the indeterminate line stands still as the whole track with the bar over it at 66% opacity, the wavy one included, and the ring turns once every 2.4s with its arc held at a quarter of the circle. Kanso's page gives the still bar 40%, but that is under 3:1 against the page in the light scheme, and the still bar is all a sighted reader sees of the wait.

## When to use

- To show how far along a task is: an upload, an import, a step of a flow.
- `isIndeterminate` for work whose length is not known.
- For how full something is on a scale (storage used, a rating), use `Meter`. For a wait of a few seconds whose length is not worth showing, `LoadingIndicator` takes the place of an indeterminate ring.

## What you provide

- A name: `label`, shown above the line, or `aria-label` when the surroundings already say what the work is.
- `value` between `minValue` and `maxValue`, or `isIndeterminate` with no value.

## Props

Extends React Aria's `ProgressBar` (`value`, `minValue`, `maxValue`, `isIndeterminate`, `formatOptions`, `valueLabel`).

- `variant`: `'linear' | 'circular'`, default `'linear'` — the line fills the width it is given; the ring is 40px across.
- `shape`: `'flat' | 'wavy'`, default `'flat'` — `flat` is Kanso's plain bar and ring. `wavy` is Material Design's expressive form: the active indicator drawn as a wave beside a flat track, lying flat near either end of a determinate value. The wavy ring is 40px too, its wave scaled to fit.
- `tone`: `'accent' | 'inherit'`, default `'accent'` — `accent` is Kanso's, the bar in `accent` over a `container` track. `inherit` takes the colour around it, with the track at a quarter of it, for an indicator inside something that already has a colour, such as a button. `primary` is deprecated: it draws `accent` and warns in development.
- `label`: `ReactNode` — what the work is, shown above the line and read as its name.
- `showValue`: `boolean`, default `false` — shows the formatted value beside the label. Ignored while indeterminate.
- `buffer`: `number` — how far the work is loaded ahead of the value, on the same scale. The track is solid up to it and dotted beyond. Ignored while indeterminate.
- `diameter`: CSS length, default `'40px'` — how wide the ring is drawn; Kanso's range is 24 to 40px. Everything inside scales with it, so `1em` matches the type around it. Ignored by the line.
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

Spec: Kanso's progress, on Material Design's progress indicators, https://m3.material.io/components/progress-indicators/specs
