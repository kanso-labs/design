# Checkbox

A checkbox turns one option on or off, alone or in a group where any number can be chosen, and a parent checkbox selects a whole list at once.

## When to use

- Use it to choose any number of options, or to confirm one statement, when the choice applies on save or with an action, like the receipts a bulk delete will remove.
- Don't use it for a setting that applies at once: use Switch. For one choice among several, use RadioGroup; to filter a list by a few values, Chip.

## Anatomy

1. Box: 20px with 6px corners and a 2px `outline` border on `surface`.
2. Mark: a tick when checked, a bar when mixed, in `on-ink` on an `ink` fill.
3. Label: right of the box. The whole row, at least 48px tall, is the target.
4. Group (optional): a `<fieldset>` whose `<legend>` names the list.
5. Parent (optional): "Select all receipts", above items indented to line up with its label.

## Variants

- Single (`k-check`).
- Group (`k-group` on the `<fieldset>`, `k-group__legend` on the `<legend>`).
- Parent and items: the items sit in a nested group (`k-group--nested`), indented by `space-3xl`, the box plus its gap.

## States

- Unchecked: an empty box with an `outline` border.
- Checked: the box fills with `ink` and shows a tick. Fill and mark, not hue.
- Mixed: an `ink` box with a bar, on a parent whose items are partly checked. Choosing it checks every enabled item.
- Hover: the pointer turns into a hand.
- Focus: a 2px `focus-ring` ring 2px outside the box, for keyboard focus.
- Disabled: box and label drop to `ink` at 38% (`state-disabled-content`), with the reason underneath (`k-check__reason`): "Marina added this receipt, so only she can delete it".
- Error: for a required box, the message goes under it with the `error` icon, as in TextField.

## Accessibility

- Role and name: a native `<input type="checkbox">` inside its `<label>`, so the label is both the name and the target.
- Group: screen readers say the `<legend>` when focus enters the `<fieldset>`.
- Mixed: set the parent's `indeterminate` property from code; HTML has no attribute for it. Screen readers then say "mixed" or "partly checked".
- Disabled: tie the reason to the box with `aria-describedby`.
- Keyboard: Tab moves between boxes and Space toggles.
- Targets: the whole label row, at least 48px (`size-control-lg`).
- Contrast (light, dark): box border `outline` on `paper` 3.3 and 5.6:1; checked fill `ink` on `paper` 16.7 and 15.9:1; tick `on-ink` on `ink` 16.7 and 15.9:1; label `ink` on `paper` 16.7 and 15.9:1; focus ring 7.3 and 9.0:1. Disabled boxes are exempt, which is why they carry a reason.
- Motion: none.

## Do and don't

- Do word each label as the thing chosen, in the positive: "Remind me about refills", not "Don't remind me".
- Do name every group with a legend.
- Do make "Select all" act on enabled items only.
- Do say why an item is disabled, right under it.
- Don't use a checkbox for a setting that applies at once; use Switch.
- Don't shrink the target to the 20px box; the label takes the tap too.

## What you provide

- Label and checked state; for a parent, the mixed state worked out from its items.
- Disabled state with its reason.
- The group's legend, and a name and value for forms.

## Tokens

`paper`, `surface`, `ink`, `on-ink`, `ink-muted`, `outline`, `focus-ring`, `size-control-lg`, `space-xs`, `space-md`, `space-3xl`, `state-disabled-content`, `font-plain`.

## In code

`k-check`, `k-group`, `k-group__legend`, `k-group--nested` and `k-check__reason`.

`Checkbox` and `CheckboxGroup` in kanso-ui and react-native-kanso-ui, restyled to this language.
