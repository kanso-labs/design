# Switch

A switch turns a setting on or off the moment it is touched, with nothing to save, such as reminders for due tasks.

## When to use

- Use it for a setting that takes effect at once: "Remind me about due tasks".
- Don't use it for choices sent later with a form or an action: use Checkbox. For two named modes, like a list or a calendar, use SegmentedControl.

## Anatomy

1. Track: a 52 by 32px pill with a 2px border.
2. Thumb: a circle that slides from start to end.
3. Label: the setting, worded so that on reads as true.
4. Reason (optional): under a disabled switch, saying why.

## Variants

- Default (`k-switch`): one size, in a row at least 48px tall.

## States

- Off: a `surface-sunken` track with a 2px `outline` border, and a 16px `outline` thumb at the start.
- On: the track fills with `ink`, and the thumb grows to 22px of `on-ink` at the end. The state shows in shape (the thumb's size and place) and fill (an empty or a full track), not in hue, so it reads in greyscale and for people who can't tell colours apart. No green, no "On" text.
- Hover: the pointer turns into a hand.
- Focus: a 2px `focus-ring` ring 2px outside the track, following its pill.
- Disabled: track border, thumb and label drop to `ink` at 38% (`state-disabled-content`), with the reason underneath (`k-switch__reason`): "Notifications for this app are off in your phone’s settings".

## Accessibility

- Role and name: `<input type="checkbox" role="switch">` inside its `<label>`; screen readers say "switch, on" or "switch, off".
- Keyboard: Tab to it, Space toggles.
- Keep the label the same in both states; the switch says on or off.
- If the change fails to save, flip it back and say why in a Snackbar.
- Targets: the whole label row, at least 48px (`size-control-lg`).
- Contrast (light, dark): off border `outline` on `paper` 3.3 and 5.6:1; on track `ink` on `paper` 16.7 and 15.9:1; on thumb `on-ink` on `ink` 16.7 and 15.9:1; label `ink` on `paper` 16.7 and 15.9:1; focus ring 7.3 and 9.0:1.
- Motion: the thumb slides and grows over `--k-motion-medium` (300ms) on `--k-ease-spring`, and the track fills over `--k-motion-short` (150ms). With reduced motion, both change at once.

## Do and don't

- Do apply the change at once.
- Do word the label as what is on: "Remind me about due tasks".
- Do say why a switch is disabled, right under it.
- Don't put a switch in a form with a Save button; use Checkbox.
- Don't use a switch to start an action, like "Export now"; use Button.
- Don't colour the track for on; the ink fill and the bigger thumb are the state.

## What you provide

- Label, the on or off state, and what happens on change.
- Disabled state with its reason.

## Tokens

`paper`, `surface-sunken`, `ink`, `on-ink`, `outline`, `focus-ring`, `radius-pill`, `size-control-lg`, `space-md`, `space-3xl`, `state-disabled-content`, `font-plain`. Motion comes from bundle.css: `--k-motion-short`, `--k-motion-medium`, `--k-ease-standard`, `--k-ease-spring`.

## In code

`k-switch` on the `<label>`, `role="switch"` on its checkbox, and `k-switch__reason`.

`Switch` in kanso-ui and react-native-kanso-ui, restyled to this language.
