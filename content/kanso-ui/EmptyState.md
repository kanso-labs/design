# EmptyState

What a screen, a list or a section draws when it has nothing to show.

No Material Design page draws an empty state, so its layouts are the library's
own, built from the pages' parts: a mark in a filled circle, a title in title
large, a line in body medium on on-surface-variant, and one common button. The
rows follow the lists page's 56dp and 72dp items.

## When to use

- `kind="first"` (default): a screen or a list with nothing in it yet. A 64dp
  mark in the primary container, the title, the line (at most 280dp wide) and
  one filled button, centred across and starting 40dp under what is above it,
  so it reads as the top of the screen rather than floating in its middle.
- `size="inline"`: the same for a section, as a 72dp row with a 40dp mark and
  the line alone.
- `kind="done"`: a list some things were in and none are left. A check in the
  primary role and the line, in a 56dp row where the rows were. No title and
  no button: nothing is wrong.
- `kind="status"`: a screen that cannot show what it was opened for. The first
  layout with a neutral mark and an outlined button, since what it offers is a
  way round rather than the screen's main action.
- Content that is still loading: use `Skeleton`.

## What you provide

- `description`: the line saying what is empty, what is done, or what can be
  done about it. Required on the row forms, since it is all they say.
- `title` (`first` and `status`): a heading, at `headingLevel` (default `2`,
  under the app bar's `<h1>`).
- `icon`: the glyph in the mark, `1em` square in `currentColor`; it is drawn at
  32dp in a screen's mark and 20dp in a section's. `done` draws its own check.
- `action` (`first` and `status`): `{ label, onPress }` or `{ label, href }`,
  the one button.

## Props

- `kind`: `'first' | 'done' | 'status'`, default `'first'`.
- `size`: `'default' | 'inline'`, default `'default'`; `inline` is for `first`
  only.
- `headingLevel`: `1`–`6`, default `2`.
- `render`, `className`, `style` and `ref` land on its own element.

Each form takes only its own parts, so a title on `done` does not compile. The
mark is decorative and hidden from screen readers. An empty state is not
announced as it appears: where removing the last item or a failed load swaps
one in, announce the change through a live region already on the page.

## Example

```jsx
const { EmptyState } = window.KansoLabsKansoUi

<EmptyState
  action={{ label: 'Label', onPress: add }}
  description="Supporting line"
  icon={icon}
  title="Headline"
/>
<EmptyState size="inline" icon={icon} description="Supporting line" />
<EmptyState kind="done" description="Supporting line" />
```
