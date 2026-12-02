# Meter

A meter shows how much of a known total is done or used, such as focus minutes against the day's goal, items done or each person's share in a project.

## When to use

- Use it when there is a total and the value moves with what the person does: Focus 50/100 min, Check-ins 2/4, Tasks 1/4.
- Don't use it while the app loads or saves something: use ProgressIndicator. Don't use it for a value the person sets: use Slider.

## Anatomy

1. Label, on the left of the head (`k-meter__head`).
2. Value in figures, on the right (`k-meter__value`), its unit in plain text (`k-figure__unit`).
3. Track (`k-meter__track`).
4. Fill, or one segment per item (`k-meter__fill`).
5. Caption, optional (`k-meter__caption`).
6. Marker, optional, on the thick meter (`k-meter__marker`).

## Variants

- Continuous: one `k-meter__fill` with a width, for minutes and money.
- Segmented: `k-meter--segmented`, one segment per item, for counts up to 8. Items not done yet are `k-meter__fill--empty`.
- Late: `k-meter__fill--late` hatches a segment in `caution` and `caution-stripe`.
- Ink: `k-meter__fill--ink` when the bar compares people rather than progress toward a goal.
- Thick: `k-meter--thick`, 8 px, for each person's share of a project, with `k-meter__marker` at the target.

## States

- Empty, partial, full: the written value always says how far ("0/100 min", "100/100 min"), so length is never the only cue.
- Late: a hatched segment plus the word in the caption, "1 late" in `caution`. The hatch is a pattern, so it reads without colour.
- Target: the marker is `on-ink` where it crosses the ink fill and `ink` where it falls on the empty track, so it always shows.

A meter is not interactive: no hover, focus or pressed states.

## Accessibility

- One value: `role="progressbar"` on the meter, `aria-labelledby` its label, `aria-valuemin`, `aria-valuemax`, `aria-valuenow`, and `aria-valuetext` in words ("2 of 4 done, 1 late"). ARIA's `meter` role is closer in meaning, but screen readers announce it unevenly.
- Two values, such as shares against a target: `role="img"` with the whole sentence in `aria-label`.
- Contrast: the `accent` fill is 7.3:1 on paper in light and 9.0:1 in dark, and 6.3:1 and 6.8:1 on the `container` track (computed from the tokens). The `ink` fill is 14.3:1 and 12.0:1 on the track; an `on-ink` marker on it 16.7:1 and 15.9:1.
- "1 late" in `caution` is 4.6:1 on paper and 4.8:1 on surface in light, 11.0:1 and 10.0:1 in dark: keep it on paper or surface.
- Motion: the fill does not animate. A product that animates a change stops it under `prefers-reduced-motion`.

## Do and don't

- Do write the value beside the bar, in figures: "50/100 min".
- Do use segments for small counts and a continuous fill for minutes and money.
- Do say "late" in words next to a hatched segment.
- Don't fill a segment with `caution` without the hatch and the word.
- Don't use a meter to show loading.

## What you provide

- Label, value, total and unit; for segments, the count and which ones are late.
- An optional caption, the target for the marker, and the `aria-valuetext` or `aria-label` sentence.

## Tokens

`accent`, `ink`, `on-ink`, `container`, `caution`, `caution-stripe`, `ink-muted`, `font-plain`, `font-mono`.

## In code

`k-meter`, `k-meter__head`, `k-meter__value`, `k-meter__track`, `k-meter__fill`, `k-meter__fill--late`, `k-meter__fill--ink`, `k-meter__fill--empty`, `k-meter--segmented`, `k-meter--thick`, `k-meter__caption`. The marker (`k-meter__marker`), the caution caption (`k-meter__caption--caution`) and equal segments are written in the preview until bundle.css has them.

Maps to Meter in kanso-ui and react-native-kanso-ui.
