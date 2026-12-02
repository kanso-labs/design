# Button

A pill that runs one action when pressed, used for the commands of a screen such as "Mark as taken" or "Settle up".

## When to use

Use a button when a press does something. Two rules set its weight.

- **One accent action per screen.** `k-btn--accent` is the single action the screen exists for: "Settle up" on a group. With a spotlight card on screen, its main action is the highlight and no button is accent.
- **Ink is the strong action.** `k-btn--ink` is the main action everywhere else: "Mark as taken" in a dose sheet, "Save expense" in the log form, "Log" in the web app bar.

Use Link to go somewhere, IconButton when an icon alone is clear, Fab for the floating "Log" on phones, and SegmentedControl or Chip to choose or filter.

## Anatomy

1. Container: a pill (`radius-pill`), 48px tall by default.
2. Icon, optional: 20px, before the label.
3. Label: one to three words, 15px at weight 600.
4. State layer: the label colour over the fill on hover and press.

## Variants

- `k-btn--accent`: the highlight. `k-btn--ink`: the strong action.
- `k-btn--tonal`: secondary, on `container`: "Snooze 30 min".
- `k-btn--outline`: secondary, with a 1px `outline` edge: "Skip today".
- `k-btn--text`: the quietest, an accent label with no fill: "Undo".
- `k-btn--critical`: destructive actions only: "Delete receipt".
- Sizes: `k-btn--sm` (32px) and `k-btn--md` (40px) on the web, no modifier (48px) on phones, `k-btn--xl` (56px) for the spotlight's main action.
- `k-btn--block`: full width, for the main action at the foot of a phone sheet.
- Spotlight card only: `k-btn--on-spot`, `k-btn--on-spot-tonal`, `k-btn--on-spot-outline`.

## States

- Hover and pressed: the state layer at `state-hover` (8%) and `state-pressed` (12%); pressed also shrinks the pill to 98%.
- Focus: the 2px `focus-ring`, 2px outside; `on-spotlight` in the spotlight.
- Disabled (`disabled` or `aria-disabled="true"`): `ink` at 12% behind a label at 38%. Say why beside it, "Add an amount to save", so the fade is never the only message.

## Accessibility

- A `<button>` named by its visible label; an `<a href>` wears `k-btn` only when it navigates.
- Tab reaches it; Enter and Space press it. `disabled` leaves the tab order; `aria-disabled="true"` stays focusable: point `aria-describedby` at the reason and ignore the press.
- Targets: 48px on phones; 40px and 32px on the web only.
- Contrast, light / dark: `on-accent` on `accent` 7.6 / 7.7:1; `on-ink` on `ink` 16.7 / 15.9:1; `ink` on `container` 14.3 / 12.0:1; `accent` text on `paper` 7.3 / 9.0:1; `on-critical` on `critical` 6.5 / 7.7:1; the `outline` edge on `paper` 3.3 / 5.6:1; the focus ring on `paper` 7.3 / 9.0:1. Tonal and text buttons are found by their label.
- Motion: a 150ms spring on press, off under `prefers-reduced-motion`.

## Do and don't

- Do name the outcome in sentence case: "Mark as taken", "Snooze 30 min".
- Do put the strongest action first, with one strong button per group.
- Don't add a second accent button, or one beside a spotlight card.
- Don't use critical for a debt or a late dose: it means destructive.
- Don't write "OK", "Submit" or Title Case.

## What you provide

- Label in sentence case, variant and size.
- Icon name, optional: `add`, `receipt_long`.
- The press handler, or an `href` when it navigates; when disabled, the reason.

## Tokens

`accent`, `on-accent`, `ink`, `on-ink`, `container`, `outline`, `critical`, `on-critical`, `spotlight-button`, `on-spotlight-button`, `spotlight-tonal`, `spotlight-line`, `on-spotlight`, `focus-ring`, `radius-pill`, `size-control-sm`, `size-control-md`, `size-control-lg`, `size-control-xl`, `size-icon-md`, `space-sm`, `space-md`, `space-lg`, `space-xl`, `space-2xl`, `space-3xl`, `state-hover`, `state-pressed`, `state-disabled-container`, `state-disabled-content`, `font-plain`.

## In code

`k-btn` with `k-btn--accent`, `k-btn--ink`, `k-btn--tonal`, `k-btn--outline`, `k-btn--text`, `k-btn--critical` or a spotlight variant; `k-btn--sm`, `k-btn--md`, `k-btn--xl`; `k-btn--block`; a `k-icon` inside.

Maps to Button in kanso-ui and react-native-kanso-ui.
