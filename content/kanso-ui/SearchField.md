# SearchField

A search bar: a keyword typed into a pill, submitted with Enter and cleared with Escape or its clear button.

It is Kanso's search pill: 48px tall on `surface-sunken`, with the pill corner, 16px of padding at either end and 10px between its parts. Kanso's 20px search icon sits at the start in `ink-muted`, the value is `t-body` in `ink` and the placeholder `ink-muted`, and Clear search is the small icon button, 32px around its icon, shown only while there is text. Hover changes only the cursor; focus rings the whole pill with 2px of `focus-ring` 2px outside it, and the fill does not change. Disabled fades the content to `ink` at 38%. Kanso's page names no error state, so an invalid pill takes the text field's: a 2px `critical` border inside the pill and the message after its `error` icon. The fill is a recess rather than a 3:1 boundary, as Kanso's page draws it: the search icon and the placeholder identify the field, and under forced colours the pill draws a 1px border. The bar grows with its container up to 720px. In a `Toolbar`, at Kanso's compact density, the pill is 40px tall with its value in `t-body-small`, so it lines up with the bar's other fields: a departure from Kanso's SearchField page, which gives the pill one size. The toolbar's `fieldDensity="comfortable"` keeps the 48px pill.

## When to use

- Filtering or searching a page or a list by keyword.
- Reach for `Autocomplete` when the bar should offer a list of suggestions under it, and `TextField` for a labelled value that is not a search.

## What you provide

- `label` (required): what the bar searches. It is read by a screen reader and never shown, since the bar draws no label.
- `placeholder`: the supporting text in the empty bar, which is what a person reads.
- A value: `defaultValue`, or `value` with `onChange`. `onSubmit` receives the value on Enter, and `onClear` is called when the bar is emptied.
- A width. The bar fills its container up to 720dp.

## Props

Extends React Aria's `SearchField` (less `children`, `isInvalid` and `validationBehavior`), so `name`, `isReadOnly` and `isDisabled` work as they do there. It takes no `variant`: the pill is its only shape.

- `placeholder`: the supporting text shown while the bar is empty; a long one ends in an ellipsis.
- `enterKeyHint`: what an on-screen keyboard's Enter key says. Default `'search'`, so the Search key shows even outside a form; inside an `Autocomplete` it is Go.
- `clearLabel`: the clear button's name for a screen reader, replacing React Aria's localised "Clear search".
- `description`: a hint under the bar. Replaced by `error` when there is one.
- `error`: the problem with the keyword, in words. Its presence draws the 2px `critical` border, shows the message after its `error` icon, and sets `aria-invalid`. Outside a `Form` the message line arrives with the message.
- `isDisabled`: fades the bar and its content.
- `inputRef`: a ref to the `<input>` itself. `ref` is the field as a whole.

A press anywhere on the bar focuses the input.

## Example

```jsx
const { SearchField } = window.KansoLabsKansoUi
<SearchField label="Label" placeholder="Supporting text" />
<SearchField
  label="Label"
  placeholder="Supporting text"
  defaultValue="Typed keyword"
  onSubmit={(keyword) => console.log(keyword)}
/>
```

Spec: https://m3.material.io/components/search/specs, drawn as Kanso's search pill.
