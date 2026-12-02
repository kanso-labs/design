# ListItem

A list item is one row of a list that sits flat on paper, such as a payment in a statement, an entry in the timeline or a project in a web list.

## When to use

- Use rows for many items of one kind that the person scans: payments, the timeline's entries, projects.
- Lead with an avatar when a person did it (a statement row) and with the time when time orders the list (the timeline).
- Use the compact row on the web, where a row is one line.
- For one object, use Card. To compare several fields across many records on the web, use Table.

## Anatomy

1. Lead: an avatar (`k-avatar`, 36px) or the time (`k-item__time`, mono, 44px wide so times line up).
2. Body (`k-item__body`): the title (`k-item__title`, 16px medium) and the meta line (`k-item__meta`, 13px, `ink-muted`), which opens with a status mark (`k-mark`) in the timeline.
3. Trail (`k-item__trail`): a mono figure with its sign, or a chevron (`k-item__chevron`) on a row that opens something.
4. Hairline: 1px of `divider` above every row after the first (`.k-item + .k-item`).

## Variants

- Statement row: avatar, title, meta "30 Nov · You paid 212.40", trail "+106.20" in `k-figure--positive`. An ordinary payment out stays `ink`: "−11.95".
- Time-led row: `k-item__time` "15:00", the title, a meta line with `k-mark--square is-next` and "Task · Home".
- Compact, `k-item--compact`: 44px (`size-row-compact`), for one-line rows on the web.
- Selected, `k-item--selected`: `accent-soft` fill and `on-accent-soft` text, for the row whose detail is open.
- Inset list, `k-list--inset`: rows and hairlines start 16px in from the edge.

## States

- Rest: flat on `paper`.
- Hover and pressed, on rows that are links or buttons: a `surface-sunken` fill.
- Focus: the 2px `focus-ring`, 2px outside the row.
- Selected: the `accent-soft` fill, a semibold title and `aria-current`. The fill is only 1.2:1 against `paper` in light, so the weight carries the state without colour.
- Status, in the timeline: the mark's shape is the type (circle event, pill session, diamond payment, square task) and its fill the state (filled done, outlined next, `caution` late, `accent` now); the meta line says it in words, "Task · 1 h 32 late".
- No disabled state: leave out a row that can't be used.

## Accessibility

- Static rows are `<li class="k-item">` in a `<ul class="k-list">`. A row that opens something is one `<a class="k-item" href>` among its siblings in a `<nav>` or a `<div class="k-list">`; its name is its text, title first.
- Keyboard: Tab moves from row to row and Enter opens one. Mark the open row with `aria-current="page"`.
- Avatars and marks are `aria-hidden="true"`; the meta line names the person and the state. Use `<time>` for the lead time.
- Contrast from tokens.json, light then dark: `ink` on `paper` 16.7:1 and 15.9:1; `ink-muted` 6.4:1 and 8.9:1; `positive` 6.3:1 and 10.9:1; `on-accent-soft` on `accent-soft` 9.5:1 and 9.6:1; the late mark's `caution` 4.6:1 and 11.0:1, above the 3:1 a mark needs. `positive` on `accent-soft` holds 5.4:1 and 7.1:1.
- Targets: 60px rows (`size-row`) on phones and 44px on the web, above the 48px and 32px minimums. Motion: none.

## Do and don't

- Do keep rows flat on `paper`, with hairlines between them.
- Do sign every amount, with the real minus sign: "−11.95".
- Do keep times in the lead column, in mono.
- Do write the state in words beside the mark.
- Don't put each row in its own card.
- Don't colour an amount that has no sign.
- Don't put two things in the trail.

## What you provide

- The lead: the person's initial and style, or the time.
- The title, the meta text and, in the timeline, the mark's type and state.
- The trailing amount as a number with its sign rule, or nothing.
- For rows that open something: the link or handler, and which row is selected.

## Tokens

`paper`, `ink`, `ink-muted`, `divider`, `surface-sunken`, `accent-soft`, `on-accent-soft`, `positive`, `caution`, `accent`, `focus-ring`, `size-row`, `size-row-compact`, `space-lg`, `space-md`, `space-2xs`, `font-plain`, `font-mono`.

## In code

`k-list`, `k-list--inset`, `k-item`, `k-item--compact`, `k-item--selected`, `k-item__time`, `k-item__body`, `k-item__title`, `k-item__meta`, `k-item__trail`, `k-item__chevron`, with `k-avatar`, `k-mark` and `k-figure--positive`. Maps to ListItem, inside List, in kanso-ui and react-native-kanso-ui.
