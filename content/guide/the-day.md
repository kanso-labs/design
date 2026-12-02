# Pattern: the day

The day is everything a person did and will do today, in one list ordered by time, with a line for now. Every kind of thing shares it, and their status marks tell them apart. In Daily that is doses, focus sessions, expenses and tasks.

## On phones

- Under the spotlight and the summary, "Later today" lists what is still ahead as two-line `ListItem` rows: the time in mono in the `leading` slot, the title, and a `supporting` line with the status mark and the kind ("Task · Home").
- What already happened folds into "Earlier" above the now line, collapsed to one line ("Earlier · 5"), so the screen stays about the rest of the day. A `Disclosure` holds it.

## On the web

- The day is a compact `Table` with Time, Item, Detail and Status. The item cell leads with the status mark.
- The now line sits between the last past row and the first future one, with the time: "Now · 14:32". Divider's now line is coming; a `Separator` with a label stands in for it.
- A segmented control above the table filters by kind: All, then one segment per kind. `SegmentedButton` is the control today; SegmentedControl's look is coming.

## Status

| Row | Mark | Status |
| --- | --- | --- |
| First item, 08:04 | circle, done | Done |
| Second item, 09:10 | pill, done | Done · 50 min |
| Third item, 12:47 | diamond, done | Paid · €46.90 |
| Fourth item, 13:00 | circle, late | Late, with a caution badge |
| Fifth item, 15:00 | square, next | Upcoming |

## Rules

- Do keep the time first and in mono, so the list scans as a timeline.
- Do show late items in place, at their time, with the caution mark and a badge, and also in the spotlight.
- Don't sort the day by kind or by status: time is the order.
- Don't animate the now line; it moves when the list is refreshed.

## Components

`ListItem`, `Table`, StatusMark (coming), `Badge`, `Separator` (Divider's look coming), `SegmentedButton` (SegmentedControl's look coming).
