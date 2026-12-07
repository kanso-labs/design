# Meter

How full something is, on a scale it names: storage used, a share of a whole, how many of a set are done.

It follows Kanso's Meter page: a 4px `container` track with 2px corners and the fill in `accent` from its start, with no stop indicator and no gap. The label is 13/18 at weight 500 in `ink-muted`, and the value is set in mono at 14/20 with tabular figures in `ink`, 6px above the track. Kanso's variants are props: a thick 8px meter, one segment per item with late ones hatched, a target marker across the bar, and a caption under it.

Its role is `progressbar`, as Kanso's page asks, since screen readers announce the `meter` role unevenly. Its value text comes from `valueLabel`, and a segmented meter without one reads as the count, "2/4", rather than as a percentage.

## When to use

- To show a measured level that always has a value: storage used, a share of a budget, how many of a set are done.
- For how far along a running task is, or work of unknown length, use `ProgressIndicator`: a meter has no indeterminate state.

## What you provide

- A name: `label`, shown above the bar, or `aria-label` when the surroundings already name it.
- `value` between `minValue` and `maxValue` (0 and 100 by default).
- In words, whatever the drawing says that a screen reader cannot hear: a target, how many are late, or a tone's status, in `caption` or `valueLabel`.

## Props

Extends React Aria's `Meter` (`value`, `minValue`, `maxValue`, `formatOptions`, `valueLabel`).

- `label`: `ReactNode` — what is being measured, shown above the bar and read as its name.
- `showValue`: `boolean`, default `true` — shows the formatted value beside the label.
- `tone`: `'accent' | 'ink' | 'positive' | 'negative'`, default `'accent'` — `accent` is for progress towards a goal; `ink` for a bar that compares rather than counts towards something. `positive` and `negative` say the value is good or bad, and each draws a glyph before the value, a check or an exclamation mark, so the tone reads without its colour. `primary` is deprecated: it draws `accent` and warns in development.
- `size`: `'md' | 'lg'`, default `'md'` — `md` is Kanso's 4px meter, `lg` its thick 8px one, for a share of a whole.
- `segments`: `number` — draws one segment per item rather than a continuous fill, for a count of up to eight. Pass `maxValue` as the count and `value` as how many are done.
- `late`: `number` — how many segments after the done ones are late, drawn hatched in `caution`. Read only with `segments`. Say it in `caption`, "1 late", which a screen reader hears as the description.
- `target`: `number` — a value on the scale to mark across the bar with a 2px line, such as a target or an even share. Not drawn on a segmented meter. Name it in `caption`, "Target 50%", or in `valueLabel`.
- `caption`: `ReactNode` — a short line under the bar in `t-caption` and `ink-muted`, which a screen reader hears as the meter's description. With `late` set it is drawn in `caution` at weight 700.
- `formatOptions`: `Intl.NumberFormat` options that make the figure read as a percentage, a unit or a plain count, in the page's locale.

A long label with nowhere to break wraps inside itself, and the value keeps its place at the end of the line. `className` and `style` may be functions of the meter's render state, and land on the meter as a whole.

## Example

```jsx
const { Meter } = window.KansoLabsKansoUi

<Meter label="Label" value={40} />
<Meter label="Label" size="lg" target={50} caption="Target 50%" value={64} />
<Meter
  caption="1 late"
  label="Label"
  late={1}
  maxValue={4}
  segments={4}
  value={2}
/>
```

Spec: Kanso's Meter page, on Material Design's linear progress indicator, https://m3.material.io/components/progress-indicators/specs
