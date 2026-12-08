# StatusMark

A status mark is a small shape before a label that shows what kind of thing a row is and how it stands, so a column of rows reads at a glance.

## When to use

- Use it in list rows, the timeline, legends and status lines, always next to words that say the kind and the state: "Event · late".
- Use the large mark, `k-mark--xl`, where a glyph helps: beside a day's items or at the head of a detail page.
- Don't use it alone, as a button or as a count. For a count or a state that needs its own fill, use Badge; for a message, use InlineAlert.

## Anatomy

1. Shape: circle, pill, diamond or square. The shape is the kind.
2. State: a fill, an outline, a pattern or a stroke. Late, missed and skipped read by their pattern or stroke; done, now and caution by their colour.
3. Glyph, on the large mark only: a check, a cross, a minus or one the product gives.
4. Label: the kind and the state in words, in `k-status` or in the row's meta line.

## Variants

Shapes: `k-mark--circle`, `k-mark--pill`, `k-mark--diamond`, `k-mark--square`. Shape and state are independent: any shape takes any state. Which shape each kind of thing takes is the product's choice, kept the same everywhere. A product might use the circle for an event, the pill for a session, the diamond for a payment and the square for a task.

Sizes:

- The default (8 to 14 px) for rows and status lines.
- `k-mark--lg` (12 to 22 px) for legends, keys and empty states.
- `k-mark--xl`, a 24 px box with 2 px outlines that holds a glyph in a `k-icon`: 16 px in a circle or a square, 14 px in a pill and 12 px in a diamond. Done holds a check in `on-ink`, missed a cross in `ink` and skipped a minus in `ink-muted`; next, now and caution hold none unless the product gives one. A product may put its own glyph in place of the state's, or leave the glyph out. Late holds none: the hatch leaves it no room.

Without its glyph, a missed or skipped mark is an outline, as next is, so the words beside it are what tell them apart.

## States

| State | Class | Drawn |
| --- | --- | --- |
| Done | none | Filled `ink` |
| Next | `is-next` | Empty, inside a 1.5 px `ink` outline |
| Now | `is-now` | Filled `accent` |
| Late | `is-late` | A `caution` outline over a `caution` and `caution-stripe` hatch at 135°, as a meter's late segment |
| Missed | `is-missed` | An `ink` outline crossed by one stroke: past and not done |
| Skipped | `is-skipped` | An `ink-muted` outline with a bar across its middle: chosen not to do |
| Caution | `is-caution` | Filled `caution`: needs attention without being late |

The diamond's stroke and bar are drawn before it turns, so a missed diamond's stroke runs upright, from the top corner to the bottom one, and a skipped diamond's bar lies level. None of the strokes mirrors right to left.

Done, now and caution differ only in colour, so the label always says the state in words: "done", "now", "needs attention".

## Accessibility

- The mark is decorative, glyph included: `aria-hidden="true"`. The label carries the meaning, so a screen reader reads "Event · missed", never a shape.
- Marks are graphics and need 3:1 against the ground. On paper, `ink` is 16.7:1 in light and 15.9:1 in dark, `caution` 4.6:1 and 11.0:1, `accent` 7.3:1 and 9.0:1, and the skipped outline in `ink-muted` 6.4:1 and 8.9:1.
- The `k-status` label is `ink-muted`: 6.4:1 on paper in light and 8.9:1 in dark.
- Forced colours: the marks keep their fills, outlines and strokes in `CanvasText`, skipped in `GrayText`, and now in `Highlight` with its glyph in `HighlightText`.
- A mark is never a target. The row around it is.

## Do and don't

- Do write the kind first, then the state or the detail: "Event · late", "Task · Home".
- Do keep one mapping of kinds to shapes across a product.
- Do say the state in words when a missed or skipped mark has lost its glyph.
- Don't invent a fifth shape or a new fill: the seven states are the set. Add a word instead.
- Don't use the `accent` fill for anything but the one thing happening now.
- Don't drop the label in a dense list to save space.

## What you provide

- The kind, which the product maps to a shape.
- The state: done, next, now, late, missed, skipped or caution.
- On the large mark, the glyph if it differs from the state's own.
- The label: kind, state and, when it helps, a time, list or amount ("Payment · 46.90").

## Tokens

`ink`, `on-ink`, `caution`, `caution-stripe`, `accent`, `on-accent`, `ink-muted`, `space-sm`, `font-plain`, `font-mono`.

## In code

`k-mark`, `k-mark--circle`, `k-mark--pill`, `k-mark--diamond`, `k-mark--square`, `is-next`, `is-now`, `is-late`, `is-missed`, `is-skipped`, `is-caution`, `k-mark--lg`, `k-mark--xl`, `k-status`.

New in Kanso, it brings together Spectrum's status light (a dot before a label) and the shapes of Material 3 Expressive. kanso-ui (since 0.56.0) and react-native-kanso-ui (since 0.21.0) build it as `StatusMark`. kanso-ui draws missed, skipped and caution, the large mark and late's hatch at every size since 0.62.0; react-native-kanso-ui (0.24.0) still draws done, next, late and now, with late as a `caution` fill, at the two smaller sizes.
