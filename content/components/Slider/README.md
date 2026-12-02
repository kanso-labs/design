# Slider

A slider sets a number in a known range by dragging, tapping or the arrow keys, such as the length of a focus session, and always shows the value in text.

## When to use

- Use it for a value in a known range with even steps, where the rough size matters more than the exact digit: a session of 5 to 60 min, in steps of 5.
- Don't use it for exact numbers or money: use TextField with the mono amount variant. For a few named levels, use SegmentedControl or RadioGroup; to show progress, Meter.

## Anatomy

1. Label (in `k-slider__head`): what it sets, "Focus session length".
2. Value (`k-slider__value`): the value and its unit in `font-mono`, "25 min".
3. Track: 6px, `accent` up to the thumb, like a meter's fill, and `container` after it.
4. Thumb: a 24px `ink` circle with a 3px `surface` border and `shadow-1`.

## Variants

- Default (`k-slider`): one size; the input is 48px tall across its full width.

## States

- Rest: fill and thumb at the value, the value in text above.
- Hover: the pointer turns into a hand.
- Dragging: the value text changes with every step.
- Focus: a 2px `focus-ring` ring 2px outside the slider's 48px row.
- Disabled: avoid it; when a value is fixed, show it as text with the reason.

## Accessibility

- Role and name: a native `<input type="range">` with `min`, `max` and `step`, named by its `<label for>`. `aria-valuetext` ("25 minutes") makes screen readers say the unit, not just "25".
- Keyboard: the arrow keys move one step (5 min); Home and End jump to 5 and 60 min.
- The value is always in text, so nobody has to judge the thumb's place or the fill's colour to know it, and it matches what a screen reader says.
- Dragging is never the only way: a tap on the track moves the thumb there (WCAG 2.2, 2.5.7 Dragging Movements), and the keys step it.
- Targets: the whole 48px row takes taps and drags, not only the 24px thumb.
- Contrast (light, dark): thumb `ink` on `paper` 16.7 and 15.9:1; fill `accent` on `paper` 7.3 and 9.0:1; value `ink` on `paper` 16.7 and 15.9:1; label `ink-muted` on `paper` 6.4 and 8.9:1; focus ring 7.3 and 9.0:1. The empty `container` track is only a guide; the thumb and the value text carry the state.
- Motion: none of its own; the thumb follows the pointer.

## Do and don't

- Do show the value with its unit, in mono: "25 min".
- Do use steps people think in, like 5 min.
- Do update `--k-fill`, the value text and `aria-valuetext` on every `input` event.
- Don't hide the value until the person drags.
- Don't use a slider for money or any number that must be exact.

## What you provide

- Label, `min`, `max`, `step` and the value.
- The unit, for the value text and `aria-valuetext`.
- What happens on change.

## Tokens

`paper`, `surface`, `container`, `accent`, `ink`, `ink-muted`, `focus-ring`, `shadow-1`, `space-sm`, `font-plain`, `font-mono`.

## In code

`k-slider`, `k-slider__head`, `k-slider__value`, and `--k-fill` on the input: the filled share as a percentage, from which Chromium and Safari paint the fill (Firefox uses `::-moz-range-progress`).

`Slider` in kanso-ui and react-native-kanso-ui, restyled to this language.
