# StatusMark

A status mark is a small shape before a label that shows what kind of thing a row is and what state it is in, so a column of rows reads at a glance.

## When to use

- Use it in list rows, the timeline, legends and status lines, always next to words that say the type and the state: "Event · late".
- Don't use it alone, as a button or as a count. For a count or a state that needs its own fill, use Badge; for a message, use InlineAlert.

## Anatomy

1. Shape: circle, pill, diamond or square. The shape is the type.
2. Fill: filled ink, outlined, caution or accent. The fill is the state.
3. Label: the type and the state in words, in `k-status` or in the row's meta line.

## Variants

Shapes: `k-mark--circle`, `k-mark--pill`, `k-mark--diamond`, `k-mark--square`. Each product maps its own types to the four shapes and keeps that mapping everywhere. A product might use the circle for an event, the pill for a session, the diamond for a payment and the square for a task.

Sizes: the default (8 to 14 px) for rows and status lines; `k-mark--lg` for legends, keys and empty states.

## States

| State | Class | Fill |
| --- | --- | --- |
| Done | none | Filled `ink` |
| Next | `is-next` | Empty, with a 1.5 px `ink` outline |
| Late | `is-late` | `caution` |
| Now | `is-now` | `accent` |

Next is the only state the fill shows by itself (outlined, not filled). Done, late and now differ only in colour, so the label always says the state in words: "done", "late", "now".

## Accessibility

- The mark is decorative: `aria-hidden="true"`. The label carries the meaning, so a screen reader reads "Event · late", never a shape.
- Marks are graphics and need 3:1 against the ground. On paper, `ink` is 16.7:1 in light and 15.9:1 in dark, `caution` 4.6:1 and 11.0:1, `accent` 7.3:1 and 9.0:1.
- The `k-status` label is `ink-muted`: 6.4:1 on paper in light and 8.9:1 in dark.
- A mark is never a target. The row around it is.

## Do and don't

- Do write the type first, then the state or the detail: "Event · late", "Task · Home".
- Do keep one mapping of types to shapes across a product.
- Don't invent a fifth shape or a new fill: add a word instead.
- Don't use the `accent` fill for anything but the one thing happening now.
- Don't drop the label in a dense list to save space.

## What you provide

- The type, which the product maps to a shape.
- The state: done, next, late or now.
- The label: type, state and, when it helps, a time, list or amount ("Payment · 46.90").

## Tokens

`ink`, `caution`, `accent`, `ink-muted`, `space-sm`, `font-plain`, `font-mono`.

## In code

`k-mark`, `k-mark--circle`, `k-mark--pill`, `k-mark--diamond`, `k-mark--square`, `is-next`, `is-late`, `is-now`, `k-mark--lg`, `k-status`.

New in Kanso, it brings together Spectrum's status light (a dot before a label) and the shapes of Material 3 Expressive. kanso-ui (since 0.56.0) and react-native-kanso-ui (since 0.21.0) build it as `StatusMark`.
