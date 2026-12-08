# Divider

A divider is the 1px hairline that separates content on paper, and its accented form, the now line, marks the current time inside the timeline.

## When to use

- Rows in a list draw their own hairline (`.k-item + .k-item`); don't add a divider between rows.
- Use `k-divider` between two groups inside one block, such as the parts of a total and its result.
- Use the now line once, in the timeline, between the last entry before now and the first one after it.
- Don't use a divider to draw a box (use Card) or in place of space between sections (use `space-xl` and a section title).

## Anatomy

Hairline:

1. A 1px line of `divider`, the full width of its container, with no margin.

Now line (`k-now`):

1. Label (`k-now__label`): "Now · 14:32", an `accent` pill with `on-accent` text, 26px tall.
2. Line (`k-now__line`): 2px of `accent`, filling the rest of the row.

## Variants

- `k-divider`, on an `<hr>`: the standalone hairline.
- Row hairline: the top border that every `k-item` after the first draws, inset with the list in `k-list--inset`.
- `k-now`: the now line, an item of the `k-list` that stands in for the hairline between two rows.

## States

Dividers are static. The now line moves with the clock: its label updates once a minute, and when an entry's time passes the line moves below that entry. It steps without animation.

## Accessibility

- An `<hr>` is announced as a separator, so use one only where the break means something. Row hairlines are borders and are not announced.
- The now line is a list item with text, so screen readers meet "Now · 14:32" in order, between 13:55 and 15:00. The 2px line is `aria-hidden`; the time is a `<time>` element.
- Keyboard: neither is focusable.
- Contrast from tokens.json: the hairline is decorative and never the only boundary of a control, since controls take `outline`. The now line's `accent` holds 7.3:1 on `paper` in light and 9.0:1 in dark, and the label's `on-accent` on `accent` 7.6:1 and 7.7:1. The word "Now" says it too, so the line is not told by colour alone.
- Motion: nothing pulses or slides, so reduced motion needs no change.

## Do and don't

- Do let rows draw their own hairlines.
- Do put the now line between the last past entry and the next one, with the time in its label.
- Do keep one now line per list.
- Don't add a divider on top of a row's hairline.
- Don't use the accent for any other line.
- Don't use a divider as the edge of a control.

## What you provide

- For the hairline: where it goes.
- For the now line: the current time, written "14:32", and its place in the list.

## Tokens

`divider`, `accent`, `on-accent`, `paper`, `outline`, `radius-pill`, `space-md`, `space-xl`, `font-plain`.

## In code

`k-divider`, `k-now`, `k-now__label`, `k-now__line`, with the row hairline from `k-item`. Maps to `Divider` in kanso-ui and react-native-kanso-ui; its `label` draws the now line, which is new in Kanso.
