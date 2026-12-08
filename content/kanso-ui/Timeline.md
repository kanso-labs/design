# Timeline

The day in time order: rows with a time, a status mark and a title, a mark for now between them, and what came before now and is done folded away.

It is Kanso's timeline pattern. Material Design has no timeline, so the rows are Kanso's list row — its 60px floor, 16px in, 12px between the slots, its title and its meta line — with a leading slot of the timeline's own: the time in `t-figure-small`, mono at 13/18 with tabular figures in `ink-muted`, at the end of a 72px column so the minutes align, then a 16px column with the `StatusMark` centred in it. The columns are the same on every row, so the times, the marks and the titles line up. A 1px `divider` hairline runs between rows, and none touches the now mark.

The now mark is a 32px row on the same columns: the time in a 24px `accent` pill with `on-accent` text, mono at 12/16 and 600, a 10px `accent` dot on the mark column and a 2px `accent` line to the end. On a timeline, now is the one place the accent goes. A screen reader meets it as a list item in its place, "Now, 2:15 pm"; it takes no focus.

The rows before now that are done fold behind a disclosure at the top, a row on the same columns with a clock in the mark column, "Earlier" as its title, how many it holds as its meta line, "5 done", and a chevron. It is Kanso's interactive row, with its hover and focus layers, inset ring and ripple; it opens to its own height, snaps under reduced motion, and stays searchable while closed. A past row that is late, under way, still to come, missed, skipped or cautioning stays in view above the now mark.

The time column grows with the time's text size. Once it would take more than a quarter of the timeline, below 288px at the default size, every row stacks: the time moves above its title as the row's first line, the mark beside both, and the reading order stays the same. A time breaks only between its words, "11:20" over "AM". Under forced colours the now mark keeps its shapes in `Highlight`.

## When to use

- For a day's items in time order, with where now falls among them.
- For a plain list of items with no time and no now, use `List`; for a timeline on a wide screen with columns to compare, a `Table`.

## What you provide

- `now`: the moment the now mark stands for. The timeline keeps no clock: move it as time passes.
- `Timeline.Item`s as its direct children, in time order. The timeline does not sort them, and places the now mark before the first at or after `now`. Fragments are flattened; any other child is skipped with a warning in development.
- On each row, the state in words in `supporting`, since the mark is hidden from assistive technology.

## Props

- `now`: `Date` — required.
- `formatOptions`: `Intl.DateTimeFormatOptions`, default `{ hour: 'numeric', minute: '2-digit' }` — how every time is written, in the `I18nProvider`'s locale. Options that pick no field, such as `timeZone` or `hourCycle`, keep the default; any that picks one replaces it. Name the `timeZone` for a server render.
- `nowLabel`: `string` — what a screen reader hears at the now mark. Left out, the library's own, "Now, 2:15 pm".
- `earlierLabel`: `string` — the fold's title. Left out, "Earlier", in the reader's locale.
- `earlierCount`: `(count: number) => string` — the fold's meta line. Left out, "5 done". The fold is named "Earlier, 5 done".
- `isEarlierExpanded` with `onEarlierExpandedChange`, or `defaultEarlierExpanded` (default `false`) — whether the fold is open.
- Any attribute a `<div>` takes; `className`, `style` and `ref` land on the root.

`Timeline.Item` (also exported as `TimelineItem`):

- `time`: `Date` — required. When the row is; it places the row against `now`.
- `children`: the title.
- `supporting`: the meta line, the kind and the state in words, "First item · done".
- `state`: StatusMark's state, default `'next'`: `done`, `next`, `late`, `now`, `missed`, `skipped` or `caution`. Only a `done` row before `now` folds.
- `shape`: StatusMark's shape, default `'circle'`.
- `timeLabel`: your own words in the time column, such as "Tonight". The row is still placed by `time`.
- `action`: one control at the end of the row, such as an `IconButton`. The row itself is not a control.

A `Timeline` takes its width from its container. Where its width comes from its content — a flex row, a centred column — it is five time columns wide, 360px at the default size, and no wider than its container; its narrowest is 144px.

## Example

```jsx
const { Timeline } = window.KansoLabsKansoUi

<Timeline now={now}>
  <Timeline.Item state="done" supporting="First item · done" time={eight}>
    First item
  </Timeline.Item>
  <Timeline.Item shape="square" supporting="Second item · next" time={three}>
    Second item
  </Timeline.Item>
</Timeline>
```

Spec: Kanso's timeline pattern. Material Design has no counterpart; the rows follow its lists page in Kanso's row, https://m3.material.io/components/lists/specs
