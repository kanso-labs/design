# Fab

The floating action button: a 56px ink button at the bottom right of a phone screen that starts the action people take most, "Log".

## When to use

- On phones, for the one creation action people reach for most: "Log" opens the log form (Expense, Task, Dose, Focus). One per screen.
- On the web there is no FAB. The same action sits in the app bar as an ink button: `k-btn k-btn--ink k-btn--md` with the `add` icon and "Log".

Use Button for secondary actions and for actions on one item, NavigationBar to move between screens, and no FAB at all inside a sheet or a dialog.

## Anatomy

1. Container: 56px tall (`size-control-xl`), `radius-lg` corners, `shadow-2`.
2. Icon: `add`, 24px.
3. Label, extended only: "Log", 16px at weight 600.
4. State layer: the label colour laid over the fill on hover and press.

## Variants

- `k-fab`: extended, ink, icon and label. The default.
- `k-fab k-fab--icon`: icon only, a 56px rounded square named "Log something", for screens where the label would cover rows.
- `k-fab--accent`: an accent fill, only when the FAB is the screen's one highlighted action: no spotlight card and no accent button on screen.

## States

- Hover: the state layer at `state-hover` (8%).
- Pressed: `state-pressed` (12%); the button shrinks to 96% and its corners tighten from `radius-lg` to `radius-md`, a change of shape as well as tone.
- Focus: the 2px `focus-ring`, 2px outside.
- Disabled: there is none; logging is always possible.

## Accessibility

- A `<button>`. Extended, the label "Log" is its name; icon only, `aria-label="Log something"`.
- Place it in the DOM after the screen's content and before the navigation bar, where it sits on screen, so Tab and screen readers meet it in that order.
- Keep it 16px (`space-lg`) from the right edge and above the navigation bar, and pad the end of the scroll by 72px so the last row clears it.
- Target: 56px.
- Contrast, light / dark: `on-ink` on `ink` 16.7 / 15.9:1, and the ink fill on `paper` 16.7 / 15.9:1; `on-accent` on `accent` 7.6 / 7.7:1, and the accent fill on `paper` 7.3 / 9.0:1; the focus ring on `paper` 7.3 / 9.0:1.
- Motion: the press is a 300ms spring; `prefers-reduced-motion` turns the shrink off.

## Do and don't

- Do keep one FAB per screen, with a one-word label.
- Do move it into the app bar as an ink button on the web.
- Don't make it accent on a screen with a spotlight card or an accent button.
- Don't float a FAB over a sheet or a dialog.
- Don't let it cover the last row; pad the end of the scroll.

## What you provide

- Label, "Log"; for icon only, the accessible name "Log something".
- Icon name: `add`.
- Variant.
- The press handler: open the log form.

## Tokens

`ink`, `on-ink`, `accent`, `on-accent`, `shadow-2`, `radius-lg`, `radius-md`, `size-control-xl`, `size-icon-lg`, `space-sm`, `space-lg`, `space-xl`, `state-hover`, `state-pressed`, `focus-ring`, `font-plain`.

## In code

`k-fab`, `k-fab--icon`, `k-fab--accent`; on the web, `k-btn k-btn--ink k-btn--md` inside `k-appbar`.

Maps to Fab in kanso-ui and react-native-kanso-ui.
