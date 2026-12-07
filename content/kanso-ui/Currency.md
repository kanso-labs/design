# Currency

An amount of money, formatted for the reader's locale in the mono face with tabular figures.

Tabular figures make a column of amounts line up on the decimal point, and the
medium weight sets a figure apart from the prose around it. Negatives carry a
true minus sign (−) rather than a hyphen, and the colour follows the sign unless
`tone` names one. It sets no font size of its own, so it takes the size of the
type around it.

## When to use

- Wherever an amount of money is shown: inside a list row, down a ledger, as a
  total, or as a large heading-scale figure.
- For a screen's hero or display number, or a signed figure with a label and a
  caption in Kanso's faces, use `Figure`. The two share one formatter, so an
  amount written by either is the same characters.
- For text that is not an amount, use `Text`.

## What you provide

- `value`: the amount, in the currency's major units (`42.5`, not `4250`).
- A container whose type sets the size: wrap it in a `Text` or put it in a
  heading for a larger figure.

## Props

- `value` (required): `number`.
- `currency`: an ISO 4217 code (default `'USD'`).
- `locale`: a BCP 47 locale. Defaults to React Aria's `I18nProvider`, and to
  the browser's language where there is none. An unusable locale falls back to
  the provider's, and an unknown currency code to the plain number with the
  code written after it.
- `sign`: `'auto' | 'always' | 'never'` (default `'auto'`). `auto` marks only
  negatives, `always` also puts a plus on positives, and `never` shows neither,
  leaving colour as the only cue, so keep it for places where the direction is
  stated some other way. An amount shown as zero takes no sign under any of
  them.
- `tone`: `'auto' | 'positive' | 'negative' | 'neutral' | 'inherit'` (default
  `'auto'`). `auto` follows the sign of the amount as shown, so one that rounds
  to zero is neutral. Positive and negative are the library's own colour roles,
  legible on the surface family; over a container of their own, such as a
  selected row or a filled card, use `inherit`, which sets no colour and
  leaves the sign to say which way the amount goes.
- `currencyDisplay`: `'symbol' | 'narrowSymbol' | 'code' | 'name'` (default
  `'symbol'`). `symbol` is the locale's own (`CA$` in American English),
  `narrowSymbol` the bare sign (`$` for every dollar), `code` the ISO code and
  `name` the currency's name in the locale's words.
- `notation`: `'standard' | 'compact'` (default `'standard'`). `compact`
  shortens a large amount to a few digits and the locale's scale (`$12B`), for
  a figure read at a glance that would otherwise overflow a narrow container.
- `minimumFractionDigits`, `maximumFractionDigits`: the fewest and most digits
  after the decimal point. Left out, the currency's minor units decide (two for
  a dollar, none for a yen). A count the runtime rejects is dropped.
- `render`: swaps the element (a `<span>` by default). An amount formatted for
  a locale other than the page's carries that locale's `lang` and `dir`.

## Example

```jsx
const { Currency, Text } = window.KansoLabsKansoUi
<Currency value={-42.5} currency="EUR" locale="de-DE" />
<Currency value={42.5} sign="always" />
<Text variant="displaySmall"><Currency value={1284.32} /></Text>
```

Spec: Material Design has no page for an amount, so it is type alone: the type
scale's mono face and medium weight with tabular figures, and the on-surface
colour role for the neutral tone.
