# StatusMark

A small shape before a label that says what kind of thing a row is and how it
stands. The shape is the kind, and the fill, outline, pattern or glyph the
state; the label says both in words.

It is Kanso's status mark with its status label. At `md` the four shapes are a
10px circle, a 14 by 8 pill, an 8px square turned 45° and a 9px square, with
1.5px outlines and strokes. The state:

- `done` is filled `ink`;
- `next` is empty inside an `ink` outline;
- `now` is `accent`, the one thing happening now and the only place the accent
  goes;
- `late` is a `caution` outline over a `caution` hatch at 135°, as Meter draws
  a late segment;
- `missed`, past and not done, is an `ink` outline crossed by one stroke;
- `skipped`, chosen not to do, is an `ink-muted` outline with a bar across its
  middle;
- `caution`, which needs attention without being late, is filled `caution`.

The label is `ink-muted` at 13 on 18, 8px after the mark, which is centred on
it. None of the strokes mirrors in a right-to-left layout. Under forced colours
the marks keep their fills and strokes in `CanvasText`, `skipped` in `GrayText`
and `now` in `Highlight`.

## When to use

- Before a row's label, a status line or a timeline entry, to show its kind
  and its state at a glance.
- At `size="lg"` in a legend, a key or an empty state.
- At `size="xl"`, the 24px mark that holds a glyph, beside a day's items or on
  a detail page.
- It is never a target: the row around it is. For a count or a dot on an icon,
  use `Badge`; for a read-only label beside a word, use `Tag`.

## What you provide

- `children`: the words beside the mark, the kind and the state, such as
  "First item · missed". The component writes no separator. Leave it out only
  where the row around the mark already says both.
- A mapping of your own kinds to the four shapes, kept the same everywhere. Any
  shape takes any state.
- Done, now and caution differ in colour alone, so the label says the state in
  words. The mark, glyph included, is hidden from assistive technology.

## Props

- `shape`: `'circle' | 'pill' | 'diamond' | 'square'` (`StatusMarkShape`,
  default `'circle'`) — what kind of thing the row is.
- `state`: `'done' | 'next' | 'late' | 'now' | 'missed' | 'skipped' |
  'caution'` (`StatusMarkState`, default `'done'`) — how it stands. Say it in
  the label too.
- `size`: `'md' | 'lg' | 'xl'` (`StatusMarkSize`, default `'md'`) — `md` for
  rows and status lines; `lg` for legends, keys and empty states, drawing the
  shapes at 16, 22 by 12, 12 and 14; `xl`, a 24px box with 2px outlines that
  holds a glyph.
- `glyph`: a node — the glyph inside an `xl` mark, in place of the state's own.
  `done` draws a check in `on-ink`, `missed` a cross in `ink` and `skipped` a
  minus in `ink-muted`; `next`, `now` and `caution` draw none unless given
  one. Drawn `1em` square in `currentColor`, 16px in a circle or a square,
  14px in a pill and 12px in a diamond. `null` draws none. Ignored with
  `late`, whose hatch leaves no room, and at `md` and `lg`.
- `render`: another element to render in place of the `<span>`. `className`
  and `style` land on it.

## Example

```jsx
const { StatusMark } = window.KansoLabsKansoUi

<StatusMark shape="square" state="missed">First item · missed</StatusMark>
<StatusMark size="xl" state="done">Second item · done</StatusMark>
```

Spec: Kanso's status mark. Material Design has no counterpart; the shapes are its expressive ones, and the label follows Kanso's status line.
