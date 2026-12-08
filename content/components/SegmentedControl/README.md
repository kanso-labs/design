# SegmentedControl

A pill of two to five segments with exactly one selected, used to switch the view below it or the kind of thing a form adds.

## When to use

- To filter the content below at once: the timeline by All, Payments, Sessions, Events and Tasks.
- To set what a form is about before it is filled in: the form's Payment, Task, Event and Session.

Use Chip when several filters can be on together, Tabs to move between pages of content, Switch for on and off, and Select for more than five options or long labels.

## Anatomy

1. Track: a `surface-sunken` pill with a 4px inset.
2. Segments: buttons 36px tall, each with a one-word label.
3. Selected segment: `surface` fill, 1px `outline` border, `shadow-1`, the label in `ink` at weight 600.

## Variants

- `k-seg`: as wide as its labels, for filters above a list.
- `k-seg k-seg--fill`: full width with equal segments, for forms and sheets on phones.

## States

- Rest: an `ink-muted` label on the track.
- Hover and pressed: the state layer at `state-hover` (8%) and `state-pressed` (12%).
- Selected: the `outline` border marks it, not only the fill, because the step from `surface-sunken` to `surface` is faint. `outline` holds 3.5:1 on `surface` in light and 5.1:1 in dark, and 3.0 / 4.5:1 against the track. The heavier label is a second cue.
- Focus: the 2px `focus-ring` around the segment.
- Disabled: there is none; leave out an option that does not apply.

## Accessibility

- Each segment is a `<button type="button">` with `aria-pressed`, and exactly one is `"true"`. The set sits in `role="group"` with an `aria-label` that says what it chooses: "Show", "What to log".
- Tab moves through the segments; Enter or Space selects. The content changes at once and focus stays where it is.
- Targets: 36px inside a 44px track; above the 32px web minimum and the 24px of WCAG 2.2 AA, below the 48px phone target.
- Contrast, light / dark: `ink-muted` on `surface-sunken` 5.9 / 7.2:1; `ink` on `surface` 17.4 / 14.4:1; the focus ring on `paper` 7.3 / 9.0:1.
- Motion: the selection moves without animation.

## Do and don't

- Do keep labels to one word, in sentence case.
- Do start with a sensible choice selected: "All", "Payment".
- Do use `k-seg--fill` in forms and on phones.
- Don't use more than five segments, or leave none selected.
- Don't use a segment to run an action.

## What you provide

- Items: two to five, each a label and a value.
- The selected value and a change handler.
- The group's name.
- The width: fit or fill.

## Tokens

`surface-sunken`, `surface`, `outline`, `ink`, `ink-muted`, `shadow-1`, `radius-pill`, `space-xs`, `space-sm`, `space-lg`, `state-hover`, `state-pressed`, `focus-ring`, `font-plain`.

## In code

`k-seg`, `k-seg--fill`, `k-seg__item` with `aria-pressed`; bundle.css gives `aria-selected` and `aria-checked` the same look, for tab and radio markup.

Maps to `SegmentedControl` in kanso-ui and react-native-kanso-ui, with a `SegmentedControl.Segment` for each segment.
