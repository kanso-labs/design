# TextField

A labelled single-line text input, drawn as the Material Design text field in a filled or an outlined box.

It follows the text fields page: a label that floats out of the empty box, 24dp leading and trailing icons, a prefix and suffix on the value's line, and a character counter opposite the supporting text. The box, label, input and message are the chrome every field in the library shares.

## When to use

- One line of free text: a name, a title, an address line.
- Reach for `TextArea` when the text runs over several lines, `NumberField` for a number with steppers, `SearchField` for a search bar, and `TokenField` when the value holds tags or mentions.
- Put several fields inside a `Form`, which reserves their message lines and hands server errors to each by `name`.

## What you provide

- `label` (required): what the field is for. It is also the field's accessible name.
- A value: `defaultValue` to let the field keep its own, or `value` with `onChange` to control it. `onChange` receives the string, not the event.
- A width. The field fills its container, so size the container or the field.

## Props

Extends React Aria's `TextField` (less `children`, `isInvalid`, `prefix` and `validationBehavior`), so `name`, `type`, `maxLength`, `isRequired`, `isReadOnly` and `isDisabled` work as they do there. `isRequired` marks the label.

- `variant`: `'filled' | 'outlined'` (`FieldVariant`, default `'filled'`) — a filled box with an underline, or an outlined box whose rule thickens and takes the primary colour on focus, with the floated label cutting it.
- `description`: a hint under the field. Replaced by `error` when there is one, so the two never stack.
- `error`: the problem with the value, in words. Its presence is the error state: the message, the underline or outline in the error colour, and `aria-invalid`. Outside a `Form` the message line arrives with the message, so the field grows.
- `floatingLabel` (default `true`): the label rests in the empty box and floats up on focus or once there is a value. `false` keeps it small at the top.
- `leadingIcon`, `trailingIcon`: 24dp icons at the ends of the box, in the muted colour; the trailing one takes the error colour in the error state. An icon sized in `em` takes the slot's size.
- `prefix`, `suffix`: muted text before and after the value, shown while focused or filled.
- `characterCount` (default `false`): counts the characters at the end of the supporting line, against `maxLength` where there is one. `characterLimitLabel` replaces what a screen reader hears about the limit, and `characterLimitReachedLabel` what it is told once the length reaches `maxLength` ("Character limit reached" in English).
- `numeric` (default `false`): sets the value in the mono face with tabular figures, for numbers compared down a column, offers a decimal keyboard, and keeps a sign left-to-right under a right-to-left locale.
- `isDisabled`: fades the box, label and value.
- `inputRef`: a ref to the `<input>` itself, for moving focus to it. `ref` is the field as a whole.

## Example

```jsx
const { TextField } = window.KansoLabsKansoUi
<TextField label="Label" defaultValue="Value" description="Supporting line" />
<TextField label="Label" variant="outlined" error="Enter a value." />
```

Spec: https://m3.material.io/components/text-fields/specs
