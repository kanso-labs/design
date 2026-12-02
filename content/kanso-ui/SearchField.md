# SearchField

A search bar: a keyword typed into a pill, submitted with Enter and cleared with Escape or its clear button.

It follows the Material Design search bar: a 56dp pill on the surface-container-high colour, a magnifier at the start, the placeholder as supporting text, and a clear button at the end while the bar holds anything. The bar grows with its container up to 720dp. Where the search page names no treatment, it borrows the text field's: a 2dp primary ring on focus, an error-coloured ring in the error state, and the shared faded look when disabled.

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
- `error`: the problem with the keyword, in words. Its presence draws the ring in the error colour, shows the message, and sets `aria-invalid`. Outside a `Form` the message line arrives with the message.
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

Spec: https://m3.material.io/components/search/specs
