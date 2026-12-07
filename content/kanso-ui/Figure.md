# Figure

A number set in type: the one hero number of a screen in the voice face, and every other amount, time and count in mono with tabular figures.

It follows Kanso's Figure page, whose three variants and three sign rules are its props. The sign carries the meaning and the colour is extra: the `positive` and `negative` tones put a sign on every value that is not zero, so "+106.20" and "−88.00" read the same in greyscale and under forced colours. The minus is U+2212, which a screen reader reads as "minus". A figure is static text: a new value replaces the old in place, with no counting animation and no motion of any kind.

## When to use

- `hero` for the one number that matters on a screen, `display` for that number where the hero does not fit — a sheet, a dialog, a narrow column — and `inline` for every other figure: at the end of a row, in a table cell, beside a meter.
- A screen has one hero or one display, never both, and neither goes in a row or a table.
- For an amount that takes the type around it, with its tone read off its sign, use `Currency`. Both format through the same module, so an amount written by either is the same characters.

## What you provide

- `value` (required): the number, or `null` while it loads. A `null` value shows no number rather than a zero, keeps the line the number will take so the label and caption do not move when it arrives, and marks the figure `aria-busy`.
- `label`: the line above the number that says what it is, in `t-label` and `ink-muted`. It comes before the number in the source, so it is read first.
- `caption`: the line under the number, what it is measured against, at 12/16 and weight 500 in `ink-muted`.
- `unit`: a unit after the number, "min", at 14/20 in the plain face and `ink-muted`, joined to it by a no-break space.

## Props

- `variant`: `'hero' | 'display' | 'inline'`, default `'inline'` — `hero` is Kanso's `t-hero`, Roboto Serif Light 52/58; `display` is 32/38 in the same face; `inline` is Roboto Mono at weight 500 and sets no size, taking the size of the type around it. All three set tabular figures, so a figure that changes in place does not shift its neighbours.
- `tone`: `'neutral' | 'positive' | 'negative' | 'inherit'`, default `'neutral'` — `positive` for money coming in, `negative` for a loss or a debt that needs action, and `neutral`, in `ink`, for an ordinary payment out with its minus. `inherit` takes the colour around the figure, for one inside a container of its own.
- `sign`: `'always' | 'auto' | 'never'` — `always` puts a plus on a positive value and a minus on a negative one, `auto` a minus only, `never` neither. A zero carries none. Left out, it is `always` for the `positive` and `negative` tones and `auto` for the others.
- `currency`: an ISO 4217 code to write the value as an amount of money, with the currency's symbol and minor units. Left out, the value is a plain number in the locale's digits and separators.
- `currencyDisplay`: `'symbol' | 'narrowSymbol' | 'code' | 'name'`, default `'symbol'`, as Currency's. Read only with `currency`.
- `minimumFractionDigits`, `maximumFractionDigits`: the digits after the decimal point. Left out, a currency's own minor units decide, and a plain number shows up to three.
- `locale`: the BCP 47 locale to write the number in. Defaults to React Aria's `I18nProvider`. The number carries that locale's `lang` and `dir`.
- `render`: another element to render in place of the `<span>`.
- With a `label` or a `caption` the figure stacks the three, and `className`, `style` and `ref` land on the element around them; without, they land on the number. A figure is not focusable.

## Example

```jsx
const { Figure, ListItem } = window.KansoLabsKansoUi

<Figure
  caption="Supporting line"
  label="Label"
  minimumFractionDigits={2}
  value={1240.5}
  variant="hero"
/>

<ListItem
  supporting="Supporting line"
  trailing={<Figure minimumFractionDigits={2} tone="positive" value={106.2} />}
>
  First item
</ListItem>
```

Spec: Kanso's Figure page; no Material Design counterpart. Its type follows Kanso's `t-hero`, `t-title` and `t-figure` styles.
