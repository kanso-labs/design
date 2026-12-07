# EmptyState

What a screen, a list or a section draws when it has nothing to show.

It follows Kanso's empty state: plain words with one next step. Kanso draws the two column layouts; the two row layouts are the library's own, in Kanso's colours, on the lists page's 56px and 72px rows.

## When to use

- `kind="first"` (default): a screen or a list with nothing in it yet. Kanso's
  column, centred, 32px above and below and 20px at the sides, its parts 12px
  apart. The picture is the four status marks — circle, pill, diamond and
  square, outlined, at their large size — 8px more above the title; Kanso uses
  no illustration. The title is in the voice face at 22/28 and weight 300 in
  `ink`, the line in `ink-muted` at 15/22 and at most 320px wide, and the one
  action is the `accent` Button at 48px.
- `kind="status"`: a screen that cannot show what it was opened for. The same
  column, with the reason and a `tonal` button: a retry is a way round what
  went wrong, not the one thing that needs the person now, so it does not
  spend the accent.
- `size="inline"`: a section with nothing in it yet, as a 72px row with the
  icon in a 40px `container` circle in `ink`, and the line alone.
- `kind="done"`: a list some things were in and none are left. A 24px check
  in `ink` and the line, in a 56px row where the rows were. No title and no
  button: nothing is wrong.
- Content that is still loading: use `Skeleton`.

## What you provide

- `description`: the line saying what is empty, what is done, or what can be
  done about it. Required on the row forms, since it is all they say.
- `title` (`first` and `status`): a heading, at `headingLevel` (default `2`,
  under the app bar's `<h1>`; an `h3` in a card).
- `icon` (`size="inline"`): the glyph in the row's circle, `1em` square in
  `currentColor`, drawn at 20px. `done` draws its own check. On the column
  layouts `icon` is deprecated: the status marks take its place, so it still
  compiles, draws nothing, and warns once in development; remove it.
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
  action={{ label: 'Add', onPress: add }}
  description="Supporting line"
  title="Headline"
/>
<EmptyState size="inline" icon={icon} description="Supporting line" />
<EmptyState kind="done" description="Supporting line" />
```

Spec: Kanso's empty state, with the lists page's rows, https://m3.material.io/components/lists/specs
