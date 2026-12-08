# TextField

A labelled single-line text input, drawn as Kanso's text field.

It is Kanso's field: the label above the box, 13px at weight 500 in `ink-muted`; a 48px box on `kanso-surface` with a 1px `outline` border and 12px corners; the value in `ink`; and a hint or an error under it. Focus draws an `ink` border and a 2px `focus-ring` outline 1px outside the box, and hover changes only the cursor. Invalid, the border is 2px of `critical` and the message follows Kanso's `error` icon. Read-only fills the box with `surface-sunken`; disabled fades the border to `ink` at 12% and the content to `ink` at 38%. The field draws no transitions. It keeps the configurations of Material Design's text fields page in that look: 20px leading and trailing icons 12px from the box's edge, a prefix and suffix on the value's line, and a character counter opposite the supporting text. The box, label, input and message are the chrome every field in the library shares.

## When to use

- One line of free text: a name, a title, an address line.
- A password, with `passwordToggle`, and a one-time code, with `oneTimeCode`, on sign-in, sign-up, reset and confirm screens.
- Reach for `TextArea` when the text runs over several lines, `NumberField` for a number with steppers, `SearchField` for a search bar, and `TokenField` when the value holds tags or mentions.
- Put several fields inside a `Form`, which reserves their message lines and hands server errors to each by `name`.

## What you provide

- `label` (required): what the field is for. It is also the field's accessible name.
- A value: `defaultValue` to let the field keep its own, or `value` with `onChange` to control it. `onChange` receives the string, not the event.
- A width. The field fills its container, so size the container or the field.

## Props

Extends React Aria's `TextField` (less `children`, `isInvalid`, `prefix` and `validationBehavior`), so `name`, `type`, `maxLength`, `isRequired`, `isReadOnly` and `isDisabled` work as they do there. `isRequired` marks the label.

- `variant`: deprecated. Kanso has one field, a bordered box, which `'filled'` and `'outlined'` both draw; it warns in development, so leave it out.
- `description`: a hint under the field. Replaced by `error` when there is one, so the two never stack.
- `error`: the problem with the value, in words, written as the fix: "Enter a number, like 12.50". Its presence is the error state: the 2px `critical` border, the message after its `error` icon, and `aria-invalid`. Outside a `Form` the message line arrives with the message, so the field grows.
- `floatingLabel`: deprecated. The label sits above the box in every state; it warns in development, so leave it out.
- `placeholder`: an example value in `ink-muted` while the field is empty, such as "Ada Lovelace". It never stands in for the label, which stays above the box; rules and instructions belong in `description`.
- `leadingIcon`, `trailingIcon`: Kanso's 20px icons at the ends of the box, the leading one in `ink-muted` and the trailing one in `ink`. An icon sized in `em` takes the slot's size. A trailing `IconButton` that clears the field is the `xs` size, 32px around its icon.
- `prefix`, `suffix`: text in `ink-muted` before and after the value on its line.
- `characterCount` (default `false`): counts the characters at the end of the supporting line, against `maxLength` where there is one. `characterLimitLabel` replaces what a screen reader hears about the limit, and `characterLimitReachedLabel` what it is told once the length reaches `maxLength` ("Character limit reached" in English).
- `numeric` (default `false`): sets the value in the mono face with tabular figures, for numbers compared down a column, offers a decimal keyboard, and keeps a sign left-to-right under a right-to-left locale.
- `isDisabled`: fades the border to `ink` at 12% and the label, the value, the icons and the description to `ink` at 38%. `isReadOnly` fills the box with `surface-sunken`.
- `passwordToggle` (default `false`): makes the field a password field with an `xs` standard `IconButton` in the trailing slot, a struck-through eye while the password is hidden and an open one while it shows. The toggle has one name, "Show password" in the locale or `showPasswordLabel`, and reports its state through `aria-pressed`. A press does not move focus out of the input, and the caret and selection are kept. While the password shows, the input turns spellcheck, autocorrect and autocapitalisation off. `autoComplete` passes through, so set `current-password` or `new-password`. A `trailingIcon` beside it is not drawn, and another `type` is not used; each warns once in development.
- `oneTimeCode`: `number`, the code's length. It sets `autoComplete="one-time-code"`, a numeric keyboard, the length as `minLength` and `maxLength`, a digits-only pattern and the `numeric` look; anything the call site sets itself wins. Spaces and hyphens typed or pasted are taken out, so `123 456` goes in as `123456`. A short or non-digit code shows "Enter the 6-digit code" in the locale, but only once the field has been left, and clearing the field starts that over; the call site's own `validate` runs first. Ignored on a password field.
- `inputRef`: a ref to the `<input>` itself, for moving focus to it. `ref` is the field as a whole.

## Example

```jsx
const { TextField } = window.KansoLabsKansoUi
<TextField label="Label" defaultValue="Value" description="Supporting line" />
<TextField label="Label" placeholder="Ada Lovelace" error="Enter a value." />
<TextField autoComplete="current-password" label="Password" passwordToggle />
<TextField label="Code" oneTimeCode={6} />
```

Spec: https://m3.material.io/components/text-fields/specs, in Kanso's colours, type and metrics.
