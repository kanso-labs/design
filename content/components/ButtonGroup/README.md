# ButtonGroup

Two or three related buttons laid out together, as a row of pills or as equal filled columns, used when several actions answer the same moment.

## When to use

- A row, `k-btngroup`, for the actions on one thing: a dose's "Mark as taken", "Snooze 30 min" and "Skip today".
- The filled two-up, `k-btngroup--fill`, when two actions share the width: "Snooze 30 min" and "Skip today" under the spotlight's main action, or "Settle up" and "Add receipt" on the group screen.

Use SegmentedControl to pick one of several options, Chip for filters, and Dialog's own action row (`k-dialog__actions`) inside a dialog.

## Anatomy

1. Group: a wrapper with `role="group"` and a name.
2. Buttons: two or three `k-btn`, strongest first.
3. Gap: `space-sm` (8px) between buttons, across and down when the row wraps.

## Variants

- `k-btngroup`: pills at their natural width; they wrap to a second line when space runs out.
- `k-btngroup k-btngroup--fill`: one equal column per button across the full width; each button stretches, and its side padding drops to `space-md` so the label fits.
- In the spotlight: "Snooze 30 min" (`k-btn--on-spot-tonal`) and "Skip today" (`k-btn--on-spot-outline`) in a `k-btngroup--fill`, under the `k-btn--on-spot k-btn--xl k-btn--block` main action. SpotlightCard's `k-spot__actions` is the same two-up, built into the card.

## States

The group has no state of its own; each button keeps its hover, pressed, focus and disabled states. When an action does not apply, leave it out rather than disable it: in a fill group, the button that stays takes the width.

## Accessibility

- Give the group `role="group"` and an `aria-label` naming what the actions act on, "Omega 3" or "Home group", unless a heading beside it already says so.
- The DOM order is the visual order, strongest first, so Tab moves left to right, then down.
- Targets: every button keeps 48px on phones; the 8px gap keeps neighbours apart.
- Contrast, light / dark: each button keeps its Button pair. In the spotlight, `on-spotlight` on `spotlight-tonal` is 5.2 / 6.5:1, `on-spotlight-button` on `spotlight-button` 11.1 / 11.6:1, the `spotlight-line` edge 3.8:1, and the focus ring turns `on-spotlight`, 7.6 / 9.4:1.
- Labels never truncate: if a two-up label does not fit its half, shorten it or stack the buttons.

## Do and don't

- Do lead with the strongest action, and keep one ink or accent button per group.
- Do keep two-up labels to a few short words: "Snooze 30 min", "Skip today".
- Don't put more than two buttons in a two-up, or more than three in a row.
- Don't mix button sizes in one group.
- Don't group actions that act on different things.

## What you provide

- The buttons: label, variant and press handler for each, icon optional.
- The group's name.
- The layout: row or fill.

## Tokens

`space-sm`, `space-md`, and the tokens of its buttons, among them `accent`, `on-accent`, `ink`, `on-ink`, `container`, `outline`, `spotlight-button`, `on-spotlight-button`, `spotlight-tonal`, `spotlight-line`, `on-spotlight`.

## In code

`k-btngroup`, `k-btngroup--fill`, with `k-btn` children.

Maps to ButtonGroup in kanso-ui and react-native-kanso-ui.
