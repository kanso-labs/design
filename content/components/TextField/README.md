# TextField

A text field takes a short typed value, such as a description or an amount, under a label that stays visible above it; use it when the answer can't be picked from a list.

## When to use

- Use it for free text or a number: a description, an amount, a note; the multiline variant for more than a line.
- Don't use it to pick from known options: use Select for a list that grows, RadioGroup for two to five options in view. To find things, use SearchField.

## Anatomy

1. Label: above the field, in `ink-muted`, always visible.
2. Container: a `radius-md` box on `surface` with a 1px `outline` border.
3. Value: the typed text in `ink`; while the field is empty, the placeholder shows an example in `ink-muted`.
4. Helper text (optional): a hint or a format rule.
5. Error message: takes the helper's place, after the `error` icon.

The label sits above, as in Adobe Spectrum, whose default top label copes best with long copy, translation and narrow screens: it is read first, and a long label wraps instead of being cut off. The placeholder never stands in for it: it vanishes at the first keystroke, and translation tools often skip it.

## Variants

- Default (`k-field`, `k-field__input`): 48px (`size-control-lg`), for phones and roomy web forms.
- Amount (`k-field__input--mono`): `font-mono` with tabular figures, so 12,50 and 241,86 line up; the unit goes in the label, "Amount (R$)".
- Multiline (`textarea.k-field__input`): at least 96px tall; the person can drag it taller.
- Compact (`k-field--compact`): 40px (`size-control-md`), for dense web forms only.
- Error (`k-field--error`): see States.

## States

- Rest: a 1px `outline` border on `surface`. Hover changes only the cursor.
- Focus: a 2px `focus-ring` ring 1px outside, and an `ink` border. It shows on every focus, pointer or keyboard, since typing goes there.
- Filled: the value in `ink` replaces the placeholder.
- Error: a 2px `critical` border, and the helper line becomes the message in `critical`, after the `error` icon. Never red alone: about 1 in 12 men has a colour vision deficiency, and in dark mode `critical` is a pale pink, so the error also thickens the border, adds a shape and says the fix: "Enter an amount, like 12,50". It is `critical`, never `negative`, so a broken field can't read as a debt.
- Disabled: don't disable a field; show a fixed value as text and say why.

## Accessibility

- Name: a `<label for>` tied to the input's `id`; helper and error text tied with `aria-describedby`, read after the name.
- Errors: `aria-invalid="true"`; when a save fails, focus moves to the first field in error.
- Keyboard: Tab moves in and out; in a multiline field, Enter adds a line.
- Amounts: `inputmode="decimal"` opens a number pad with a decimal separator.
- Targets: 48px on phones; compact 40px on the web, above the 32px minimum.
- Contrast (light, dark): value `ink` on `surface` 17.4 and 14.4:1; label and helper `ink-muted` on `paper` 6.4 and 8.9:1; placeholder `ink-muted` on `surface` 6.7 and 8.1:1; border `outline` on `surface` 3.5 and 5.1:1; error `critical` on `paper` 6.3 and 11.0:1; focus ring 7.3 and 9.0:1.
- Motion: none.

## Do and don't

- Do keep the label above the field, visible while the person types.
- Do use the placeholder for an example value, like "Coffee with Marina".
- Do write the error as the fix: "Enter an amount, like 12,50", not "Invalid value".
- Don't put rules or instructions in the placeholder; use helper text.
- Don't flag an error while the person is still typing; check on leaving the field or on save.
- Don't use compact fields on phones.

## What you provide

- Label (required) and an `id`; the value; a placeholder example (optional).
- Helper text (optional), and the error message when the value is invalid.
- Input type and `inputmode`; multiline or compact.

## Tokens

`paper`, `surface`, `ink`, `ink-muted`, `outline`, `critical`, `focus-ring`, `radius-md`, `size-control-lg`, `size-control-md`, `size-icon-sm`, `font-plain`, `font-mono`.

## In code

`k-field`, `k-field__label`, `k-field__input`, `k-field__input--mono`, `k-field__help`, `k-field--error`, `k-field--compact`, and `k-icon k-icon--sm` for the error icon.

`TextField` in kanso-ui and react-native-kanso-ui, restyled to this language.
