# Chip

A small outlined pill that narrows a list, offers a related shortcut or holds a value someone typed: filter, assist and input chips.

## When to use

- Filter chips narrow a list, and several can be on at once: tasks by "Home", "Joy" and "Due today".
- Assist chips offer a shortcut that follows from what is on screen: "Split with Marina" after an expense, "Add to calendar" on a task.
- Input chips show what someone typed, such as search terms, each with its own remove button.

Use SegmentedControl when exactly one option applies, Button for a screen's main action, and Badge for a status nobody presses.

## Anatomy

1. Container: a 32px pill with a 1px `outline` border.
2. Leading icon, optional: 18px; the check of a selected filter, or the assist chip's icon.
3. Label: 14px at weight 500, in sentence case.
4. Remove button, input chips only: a 24px circle with `close`.

## Variants

- Filter: `k-chip` with `aria-pressed`. Selected is an `ink` fill, an `on-ink` label and a `check` before it; `aria-checked="true"` and `k-chip--selected` give the same look.
- Assist: `k-chip` with a leading icon and no selected state.
- Input: `k-chip k-chip--input`, the value followed by a `k-chip__remove` button.

## States

- Hover and pressed: the state layer at `state-hover` (8%) and `state-pressed` (12%).
- Focus: the 2px `focus-ring`.
- Selected: the ink fill and the check icon. The check is a shape, so selection does not rest on colour.
- Disabled: there is none; leave out a chip that cannot apply.

## Accessibility

- Filter: a `<button type="button">` with `aria-pressed`; the set sits in `role="group"` with a name, "Filter tasks". The check is `aria-hidden`; `aria-pressed` tells the state.
- Assist: a `<button>` named by its label.
- Input: the chip is not a control, its remove button is, named after the value: "Remove Groceries". After a removal, move focus to the next remove button, or to the field when none is left.
- Tab reaches each button; Enter and Space press it.
- Targets: the 32px chip meets the web minimum and the 24px remove button the WCAG 2.2 AA minimum; neither reaches the 48px phone target.
- Contrast, light / dark: `ink` on `paper` 16.7 / 15.9:1; the `outline` border on `paper` 3.3 / 5.6:1 and on `surface` 3.5 / 5.1:1; `on-ink` on `ink` 16.7 / 15.9:1; the focus ring on `paper` 7.3 / 9.0:1.
- Motion: only the state layer fades.

## Do and don't

- Do keep labels to one to three words.
- Do name each remove button after its value.
- Don't use a chip for the main action of a screen.
- Don't mix filter and assist chips in one row.
- Don't colour chips: selected is ink in every product.

## What you provide

- Label, and an icon name for assist chips.
- Filter: the selected state, a change handler and the group's name.
- Assist: the press handler.
- Input: the value and a remove handler.

## Tokens

`outline`, `ink`, `on-ink`, `focus-ring`, `radius-pill`, `space-md`, `state-hover`, `state-pressed`, `font-plain`.

## In code

`k-chip`, `k-chip--input`, `k-chip__remove`, `k-chip--selected`; `aria-pressed` or `aria-checked` on filter chips.

Maps to Chip, inside ChipGroup for a set, in kanso-ui and react-native-kanso-ui.
