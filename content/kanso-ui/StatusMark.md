# StatusMark

A small shape before a label that says what kind of thing a row is and what
state it is in. The shape is the type and the fill the state; the label says
both in words.

It is Kanso's status mark with its status label. The four shapes are a 10px
circle, a 14 by 8 pill, an 8px square turned 45° and a 9px square. The fill is
the state: `done` is filled `ink`, `next` is empty inside a 1.5px `ink` border,
`late` is `caution` and `now` is `accent`, the one thing happening now and the
only place the accent goes. The label is `ink-muted` at 13 on 18, 8px after the
mark, which is centred on it. Under forced colours the marks keep their fills
in `CanvasText`.

## When to use

- Before a row's label, a status line or a timeline entry, to show its type
  and its state at a glance.
- At `size="lg"` in a legend, a key or an empty state.
- It is never a target: the row around it is. For a count or a dot on an icon,
  use `Badge`; for a read-only label beside a word, use `Tag`.

## What you provide

- `children`: the words beside the mark, the type and the state, such as
  "First item · late". The component writes no separator. Leave it out only
  where the row around the mark already says both.
- A mapping of your own types to the four shapes, kept the same everywhere.
- Done, late and now differ in colour alone, so the label says the state in
  words. The mark is hidden from assistive technology.

## Props

- `shape`: `'circle' | 'pill' | 'diamond' | 'square'` (`StatusMarkShape`,
  default `'circle'`) — what kind of thing the row is.
- `state`: `'done' | 'next' | 'late' | 'now'` (`StatusMarkState`, default
  `'done'`) — the state the fill shows. Say it in the label too.
- `size`: `'md' | 'lg'` (`StatusMarkSize`, default `'md'`) — `md` for rows and
  status lines, `lg` for legends, keys and empty states, drawing the shapes at
  16, 22 by 12, 12 and 14.
- `render`: another element to render in place of the `<span>`. `className`
  and `style` land on it.

## Example

```jsx
const { StatusMark } = window.KansoLabsKansoUi

<StatusMark shape="square" state="late">First item · late</StatusMark>
```

Spec: Kanso's status mark. Material Design has no counterpart; the shapes are its expressive ones, and the label follows Kanso's status line.
