# Select

A select picks one value from a list that is long or keeps growing, such as the group an expense is split with, in the platform's own picker.

## When to use

- Use it for one value from more than five options, or from the person's own data that grows, like their groups: "Just me", "Home", "Chapada trip".
- Don't use it for a short, fixed set that should stay in view, like the three reminder times: use RadioGroup. To switch a view, use SegmentedControl; for actions, Menu.

## Anatomy

1. Label (`k-field__label`): above the field, always visible.
2. Field (`k-field__input` on a native `<select>`): the chosen option in `ink`.
3. Trail icon (`k-field__trail`): `expand_more` at 20px in `ink`. It is decorative and lets taps through to the select.
4. Helper text (`k-field__help`, optional).
5. Option list: drawn by the platform, a sheet or a wheel on phones and a dropdown on the web.

## Variants

- Default: 48px (`size-control-lg`).
- Compact (`k-field--compact`): 40px (`size-control-md`), for dense web forms and filter bars only.
- Error (`k-field--error`): as in TextField, for a select with no safe default that the person skipped: "Choose who to split with".

## States

- Rest: a 1px `outline` border, the chosen option in `ink`.
- Hover: the pointer turns into a hand; no colour change.
- Focus: a 2px `focus-ring` ring, and the border turns `ink`.
- Open: the platform's list, which marks the chosen option with a check or a highlight.
- Error: a 2px `critical` border, the `error` icon and words, never red alone.
- Disabled: don't disable a select; show the value as text and say why.

## Accessibility

- Role and name: a native `<select>` is a combobox named by its `<label for>`; screen readers read the chosen option as its value.
- Keyboard: Space or Alt+Down opens the list, the arrow keys move, typing jumps to an option ("C" for Chapada trip), Enter picks and Escape closes without a change. On Windows, the arrow keys also change the value with the list closed.
- Why native: on phones the system picker is large and familiar, and it works with screen readers and switch access, with no custom ARIA to get wrong.
- Targets: 48px on phones; compact 40px on the web.
- Contrast (light, dark): chosen option and icon `ink` on `surface` 17.4 and 14.4:1; label `ink-muted` on `paper` 6.4 and 8.9:1; border `outline` on `surface` 3.5 and 5.1:1; focus ring 7.3 and 9.0:1.
- Motion: none of its own; the platform animates its picker.

## Do and don't

- Do put "Just me" first, then the groups in a stable order.
- Do preselect the likely value when it is safe.
- Do keep options short, with different first letters, so typing finds them.
- Don't use a select for two to five fixed options; RadioGroup shows them all.
- Don't build a custom dropdown to restyle the list; the native picker is the accessible one.
- Don't put actions such as "New group" among the options; place a button beside the field.

## What you provide

- Label and an `id`.
- Options, each a label and a value, and the chosen value.
- Helper text and an error message (optional); compact or not.

## Tokens

`paper`, `surface`, `ink`, `ink-muted`, `outline`, `critical`, `focus-ring`, `radius-md`, `size-control-lg`, `size-control-md`, `size-icon-md`, `font-plain`.

## In code

`k-field`, `k-field__label`, `k-field__control`, `k-field__input` on the `<select>`, `k-field__trail` with `k-icon k-icon--md`, `k-field__help`, `k-field--compact`, `k-field--error`.

`Select` in kanso-ui and react-native-kanso-ui, restyled to this language.
