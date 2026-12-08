# Timeline

A timeline lists a day's items in time order, with a mark for now between them and the done part before now folded away, so the rest of the day stays in view.

## When to use

- Use it for a day's items in time order, with where now falls among them. The now mark is the one accent on the screen.
- Don't use it for items with no time or no now: use a List. For a day on a wide screen with columns to compare, use a Table.

## Anatomy

1. Time column (`k-timeline__time`): 72 px, the time at its end in mono at 13/18 with tabular figures, in `ink-muted`, so the minutes line up.
2. Mark column (`k-timeline__lead`): 16 px, a StatusMark centred in it.
3. Title and meta line, the row's `k-item__title` and `k-item__meta`; the meta line says the kind and the state in words.
4. Action, optional: one control at the end of the row, such as an icon button.
5. Now mark (`k-timeline__now`): a 32 px row on the same columns. A 24 px `accent` pill with the time in `on-accent`, mono at 12/16 and 600 (`k-timeline__pill`), a 10 px `accent` dot on the mark column (`k-timeline__dot`) and a 2 px `accent` line to the end (`k-timeline__line`).
6. Earlier fold (`k-timeline__fold`): a row on the same columns, a clock on the mark column, "Earlier" as its title, its count as the meta line ("5 done") and a chevron that turns a quarter when it opens.

Rows are Kanso's list rows: a 60 px floor, 16 px in, 12 px between the slots, and a 1 px `divider` hairline between two rows. No hairline touches the now mark.

## Variants

- Folded: the done rows before now sit behind the Earlier fold, closed. With none, there is no fold.
- Open: the fold is open and its rows run above the rest.
- Stacked: once the time column would take more than a quarter of the timeline, below 288 px at the default text size or at a large text size, the time moves above its title as the row's first line, start-aligned. The mark keeps its column beside both, and the now pill sits at the start of the line. The reading order stays the same.

## States

- Where rows go: the order is the product's, never sorted by the timeline. The now mark goes before the first row, in that order, whose time is at or after now.
- Only `done` rows before now fold away. A row before now that is late, under way, still to come, missed, skipped or needs attention stays in view, above the now mark.
- The clock is the product's: it passes now to the timeline, and moves it as time goes by.
- The fold: rest, hover, focus with Kanso's inset ring, pressed, open and closed. Under reduced motion it snaps open and the chevron snaps round.
- A long time, such as a long locale's, wraps between its words inside the pill or the column, never inside a number.
- Right to left: the columns mirror, the time sits at the inline end of its column, the line runs from the inline start and the chevron mirrors.
- Forced colours: the pill, the dot and the line are `Highlight`, the pill's time `HighlightText`; the marks draw as StatusMark draws them.

## Accessibility

- Put the timeline under a heading that names it. The rows are a list (`ul` and `li`), and each time a `time` element.
- The mark is hidden from assistive technology, as a StatusMark always is, so the meta line says the state in words: "Third item · late".
- The now mark is a list item in its place in the reading order, read as "Now, 14:15", with the drawn time hidden so it is not read twice. It is never a focus stop.
- The fold is a button with `aria-expanded` and `aria-controls`, named "Earlier, 5 done" by its own content: the title, the locale's list comma as hidden text, then the count. Closed, its list is `hidden="until-found"`, so find-in-page opens it.
- Tab reaches the fold and each row's action, in order; Enter and Space open and close the fold. Nothing else is a stop.
- Contrast: the time, title and meta line are 4.5:1 on paper; the pill's time 4.5:1 on `accent`; the line and the dot 3:1 against paper; each mark as StatusMark holds it.

## Do and don't

- Do put the timeline under a heading that names it.
- Do give each row at most one action.
- Do say the state in words in each row's meta line.
- Do pass times in the reader's locale, and use your own words in the time column, such as "Tonight", where they read better.
- Don't sort for the reader in a way that hides what is late.
- Don't use the accent anywhere else on a screen with a now mark.

## What you provide

- The rows, in time order: a time, a title, a kind and its shape, the state, and the state in words in the meta line.
- Now, from the product's own clock.
- Optionally, one action per row, your own words for a time, and the fold's title and count in your words.

## Tokens

`ink`, `ink-muted`, `divider`, `accent`, `on-accent`, `container`, `surface-sunken`, `caution`, `caution-stripe`, `space-sm`, `space-md`, `space-lg`, `radius-pill`, `size-row`, `font-plain`, `font-mono`.

## In code

`k-timeline`, `k-timeline__list`, `k-timeline__time`, `k-timeline__lead`, `k-timeline__fold`, `k-timeline__chevron`, `k-timeline__now`, `k-timeline__pill`, `k-timeline__dot`, `k-timeline__line`, on `k-list` and `k-item`.

New in Kanso, on its timeline pattern; Material Design has no timeline, so the rows are Kanso's list rows. kanso-ui builds it as `Timeline` since 0.62.0, and react-native-kanso-ui since 0.25.0.
