# Badge

A small pill of words that states a status or a count, such as "Done" or "1 h 32 late"; people read it, they do not press it.

## When to use

- To say where a row or a card stands: an item done or late, money over budget, a save that failed.
- To count what waits: 3 tasks left.
- To tag a plain attribute: "Before bed".

Use Chip or Button for anything pressed, StatusMark for the type of an item in the timeline, InlineAlert for a full sentence, and the now line's own `k-now__label` for now in the timeline.

## Anatomy

1. Container: a 26px pill; 20px for a count.
2. Icon, optional: 16px, before the words.
3. Words: one to three, 12px at weight 700 (11px in a count), in sentence case.

## Variants

- `k-badge`: neutral, on `container`: "Before bed".
- `k-badge--accent`: an `accent` fill for "Now" only; it spends the product colour.
- `k-badge--accent-soft`: a quiet `accent-soft` fill: "Up next".
- `k-badge--positive`: done, or money coming in: "Done" with `check`.
- `k-badge--caution`: late, or needs attention: "1 h 32 late" with `schedule`.
- `k-badge--negative`: money over budget: "Over budget".
- `k-badge--critical`: errors only: "Not saved" with `error`.
- `k-badge--count`: an ink pill with a number, round for one digit: 3.

## States

A badge has no hover, focus or pressed state; it changes with the data. Weekly review reads "1 h 32 late" until it is marked, then "Done". Each state is a different word, so colour is never the only cue.

## Accessibility

- A badge is text: no role, no tab stop. Put it after the title it describes, so it is read in that order.
- The words carry the meaning; the colour and the `aria-hidden` icon repeat it.
- A count needs words for screen readers: `3<span class="k-sr"> left</span>`.
- A badge is not a live region; the action that changed it gives the feedback, such as a snackbar.
- Contrast, light / dark: `ink` on `container` 14.3 / 12.0:1; `on-accent` on `accent` 7.6 / 7.7:1; `on-accent-soft` 9.5 / 9.6:1; `on-positive-soft` 10.9 / 10.3:1; `on-caution-soft` 9.5 / 10.0:1; `on-negative-soft` 10.8 / 11.2:1; `on-critical-soft` 10.7 / 11.0:1; `on-ink` on `ink` 16.7 / 15.9:1.
- Motion: none.

## Do and don't

- Do write the state as words: "Done", "1 h 32 late", "Over budget".
- Do keep one badge per row, at its end.
- Do keep negative for money and critical for errors: money over budget is never a broken field.
- Don't use the accent badge for anything but now.
- Don't use a badge as a button or a filter.

## What you provide

- The words and the variant.
- Icon name, optional: `check`, `schedule`, `error`.
- For a count: the number, and the words that say what it counts.

## Tokens

`container`, `ink`, `on-ink`, `accent`, `on-accent`, `accent-soft`, `on-accent-soft`, `positive-soft`, `on-positive-soft`, `caution-soft`, `on-caution-soft`, `negative-soft`, `on-negative-soft`, `critical-soft`, `on-critical-soft`, `radius-pill`, `size-icon-sm`, `font-plain`.

## In code

`k-badge` with `k-badge--accent`, `k-badge--accent-soft`, `k-badge--positive`, `k-badge--caution`, `k-badge--negative`, `k-badge--critical` or `k-badge--count`.

Maps to Badge in kanso-ui and react-native-kanso-ui.
